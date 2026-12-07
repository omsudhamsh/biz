export type Lang = 'en' | 'te'

export type LocalizedString = {
  en: string
  te: string
}

export type IllustrationName =
  | 'caste'
  | 'income'
  | 'residence'
  | 'obc'
  | 'ebc'
  | 'pan'
  | 'kalyana'
  | 'scholarship'
  | 'other'

export type DocItem = LocalizedString

export type DocGroup = {
  id: string
  label: LocalizedString
  items: DocItem[]
}

export type ServiceCategory = 'certificates' | 'welfare' | 'cards' | 'education'

export type Service = {
  id: string
  name: LocalizedString
  summary: LocalizedString
  icon: IllustrationName
  category: ServiceCategory
  docsStatus: 'confirmed' | 'verify'
  price: number | null
  groups: DocGroup[]
  intro?: LocalizedString[]
  note?: LocalizedString
}

export type LandIcon =
  | 'search'
  | 'file-text'
  | 'shield-check'
  | 'clock'
  | 'calendar-check'
  | 'git-branch'
  | 'pencil-line'
  | 'building-2'
  | 'message-square-warning'

export type LandService = {
  id: string
  name: LocalizedString
  description: LocalizedString
  icon: LandIcon
}

export type LandGroup = {
  id: string
  title: LocalizedString
  services: LandService[]
}

export type OtherIcon =
  | 'fingerprint'
  | 'baby'
  | 'car'
  | 'zap'
  | 'file-edit'
  | 'printer'
  | 'camera'

export type OtherService = {
  id: string
  name: LocalizedString
  description: LocalizedString
  icon: OtherIcon
  enabled: boolean
}

export type PriceEntry = {
  serviceId: string
  governmentFee: number | null
  serviceCharge: number | null
  notes: LocalizedString
  confirmed: boolean
}
