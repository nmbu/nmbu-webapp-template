import { useTranslation } from "react-i18next"

interface ToastTextProps {
  message: string
}

export default function ToastText({ message }: ToastTextProps) {
  const { t } = useTranslation()

  return t(message)
}
