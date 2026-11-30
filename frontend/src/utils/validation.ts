import type {
  StandardSchemaV1,
  StandardSchemaV1Issue
} from "@tanstack/react-form"

export function stringOnlyNumbers(value: string): boolean {
  return /^\d+$/.test(value)
}

export const onlyWhenChanged =
  <TValue>(schema: StandardSchemaV1<TValue, unknown>) =>
  ({
    fieldApi
  }: {
    fieldApi: {
      state: {
        meta: {
          isDefaultValue: boolean
        }
      }
      parseValueWithSchema: (
        schema: StandardSchemaV1<TValue, unknown>
      ) => StandardSchemaV1Issue[] | undefined
    }
  }): StandardSchemaV1Issue[] | undefined => {
    const { isDefaultValue } = fieldApi.state.meta

    return isDefaultValue ? [] : fieldApi.parseValueWithSchema(schema)
  }
