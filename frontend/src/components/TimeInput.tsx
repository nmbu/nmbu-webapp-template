import * as React from "react"
import { Clock2Icon } from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "#/components/ui/input-group"
import { applyTimeToDate, detect12Hour } from "#/utils/date"
import type { Language } from "#/shared/i18n"

type TimeValue = {
  hours: string
  minutes: string
  seconds: string
}
const EMPTY_TIME: TimeValue = { hours: "", minutes: "", seconds: "" }

type TimePeriod = "AM" | "PM"

interface TimeInputProps {
  date: Date | null
  onChange: (date: Date) => void
  language: Language
  formatOverride?: "24hr" | "12hr"
  hourStep?: number
  minuteStep?: number
  secondStep?: number
  showSeconds?: boolean
}

const MOD_60 = 60
const MOD_24 = 24
const MOD_12 = 12

const mod = (value: number, base: number) => ((value % base) + base) % base

const pad2 = (value: number) => String(value).padStart(2, "0")

const normalizeStep = (step: number | undefined, fallback = 1) => {
  if (typeof step !== "number" || !Number.isFinite(step)) return fallback
  const safe = Math.floor(Math.abs(step))
  return safe > 0 ? safe : fallback
}

export default function TimeInput({
  date,
  onChange,
  language,
  formatOverride,
  hourStep = 1,
  minuteStep = 1,
  secondStep = 1,
  showSeconds = false,
}: TimeInputProps) {
  const [time, setTime] = React.useState(EMPTY_TIME)
  const [period, setPeriod] = React.useState<TimePeriod>("AM")

  const is12Hour = React.useMemo(
    () => (formatOverride ? formatOverride === "12hr" : detect12Hour(language)),
    [formatOverride, language],
  )

  const steps = React.useMemo(
    () => ({
      hours: normalizeStep(hourStep),
      minutes: normalizeStep(minuteStep),
      seconds: normalizeStep(secondStep),
    }),
    [hourStep, minuteStep, secondStep],
  )

  React.useEffect(() => {
    if (!date) {
      setTime(EMPTY_TIME)
      setPeriod("AM")
      return
    }

    let h = date.getHours()
    const m = date.getMinutes()
    const s = date.getSeconds()

    if (is12Hour) {
      setPeriod(h >= 12 ? "PM" : "AM")
      h = h % 12 || 12
    }

    setTime({
      hours: pad2(h),
      minutes: pad2(m),
      seconds: pad2(s),
    })
  }, [date, is12Hour])

  const commitRaw24 = React.useCallback(
    (h24Raw: number, mRaw: number, sRaw: number) => {
      if (!date) return

      const secCarry = Math.floor(sRaw / MOD_60)
      const s = mod(sRaw, MOD_60)
      const minCarry = Math.floor((mRaw + secCarry) / MOD_60)
      const m = mod(mRaw + secCarry, MOD_60)
      const hours24 = mod(h24Raw + minCarry, MOD_24)

      if (is12Hour) {
        const nextPeriod: TimePeriod = hours24 >= 12 ? "PM" : "AM"
        const displayHour = hours24 % MOD_12 || MOD_12
        setPeriod(nextPeriod)
        setTime({
          hours: pad2(displayHour),
          minutes: pad2(m),
          seconds: pad2(s),
        })
      } else {
        setTime({ hours: pad2(hours24), minutes: pad2(m), seconds: pad2(s) })
      }

      onChange(
        applyTimeToDate(
          new Date(date),
          `${pad2(hours24)}:${pad2(m)}:${pad2(s)}`,
        ),
      )
    },
    [date, is12Hour, onChange],
  )

  const normalizeAndCommit = React.useCallback(
    (nextTime: TimeValue, startPeriod: TimePeriod) => {
      if (!date) return

      let h24: number
      if (nextTime.hours === "") {
        h24 = date.getHours()
      } else {
        const h = Number(nextTime.hours)
        if (is12Hour) {
          h24 = h % MOD_12
          if (startPeriod === "PM") h24 += MOD_12
        } else {
          h24 = h
        }
      }

      const mRaw =
        nextTime.minutes === "" ? date.getMinutes() : Number(nextTime.minutes)
      const sRaw =
        nextTime.seconds === "" ? date.getSeconds() : Number(nextTime.seconds)

      commitRaw24(h24, mRaw, sRaw)
    },
    [date, is12Hour, commitRaw24],
  )

  const nudgePart = React.useCallback(
    (part: keyof TimeValue, direction: 1 | -1) => {
      if (!date) return

      const step = steps[part] * direction
      commitRaw24(
        date.getHours() + (part === "hours" ? step : 0),
        date.getMinutes() + (part === "minutes" ? step : 0),
        date.getSeconds() + (part === "seconds" ? step : 0),
      )
    },
    [date, commitRaw24, steps],
  )

  const handlePartChange =
    (part: keyof TimeValue) => (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value.replace(/\D/g, "")
      const nextTime = { ...time, [part]: value }

      setTime(nextTime)

      if (value.length === 2) {
        normalizeAndCommit(nextTime, period)
      }
    }

  const handlePartBlur = () => {
    normalizeAndCommit(time, period)
  }

  const handlePartKeyDown =
    (part: keyof TimeValue) => (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "ArrowUp") {
        e.preventDefault()
        nudgePart(part, 1)
      }

      if (e.key === "ArrowDown") {
        e.preventDefault()
        nudgePart(part, -1)
      }
    }

  const handlePartWheel =
    (part: keyof TimeValue) => (e: React.WheelEvent<HTMLInputElement>) => {
      e.preventDefault()
      nudgePart(part, e.deltaY < 0 ? 1 : -1)
    }

  const handlePeriodToggle = () => {
    const nextPeriod = period === "AM" ? "PM" : "AM"

    setPeriod(nextPeriod)
    normalizeAndCommit(time, nextPeriod)
  }

  return (
    <InputGroup className="w-fit">
      <InputGroupAddon>
        <Clock2Icon className="text-muted-foreground" />
      </InputGroupAddon>
      <InputGroupInput
        type="text"
        inputMode="numeric"
        min={is12Hour ? 1 : 0}
        max={is12Hour ? 12 : 23}
        maxLength={2}
        value={time.hours}
        onChange={handlePartChange("hours")}
        onBlur={handlePartBlur}
        onKeyDown={handlePartKeyDown("hours")}
        onWheel={handlePartWheel("hours")}
        className="text-center"
        placeholder="hh"
      />
      <span className="text-muted-foreground px-1">:</span>
      <InputGroupInput
        type="text"
        inputMode="numeric"
        min={0}
        max={59}
        maxLength={2}
        value={time.minutes}
        onChange={handlePartChange("minutes")}
        onBlur={handlePartBlur}
        onKeyDown={handlePartKeyDown("minutes")}
        onWheel={handlePartWheel("minutes")}
        className="text-center"
        placeholder="mm"
      />
      {showSeconds && (
        <>
          <span className="text-muted-foreground px-1">:</span>
          <InputGroupInput
            type="text"
            inputMode="numeric"
            min={0}
            max={59}
            maxLength={2}
            value={time.seconds}
            onChange={handlePartChange("seconds")}
            onBlur={handlePartBlur}
            onKeyDown={handlePartKeyDown("seconds")}
            onWheel={handlePartWheel("seconds")}
            className="text-center"
            placeholder="ss"
          />
        </>
      )}
      {is12Hour && (
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            onClick={handlePeriodToggle}
            className="font-semibold"
          >
            {period}
          </InputGroupButton>
        </InputGroupAddon>
      )}
    </InputGroup>
  )
}
