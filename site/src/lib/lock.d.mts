export type Lock = { salt: string; rounds: number; mark: string; keys: string[] }
export const canOpen: boolean
export const readings: (typed: string) => string[]
export const findKey: (typed: string, lock: Lock) => Promise<string | null>
export const seal: (key: string, data: unknown) => Promise<string>
export const unseal: (key: string, closed: string) => Promise<unknown>
export const mark: (key: string) => string
export const makeLock: (texts: string[]) => Promise<Lock>
