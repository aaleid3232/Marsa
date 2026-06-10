export type Status =
  | 'reported' // just submitted, AI dedup running
  | 'duplicate' // AI merged into another report
  | 'pending_imam' // unique → waiting for Imam confirmation
  | 'confirmed' // Imam confirmed → broadcast to vendors
  | 'bidding' // vendors submitting price offers
  | 'offer_selected' // AI picked the winning offer
  | 'funding' // published to community, accepting pledges (held)
  | 'in_progress' // winning vendor is doing the work
  | 'completed' // vendor marked done → waiting for Imam approval
  | 'approved' // Imam approved fix → pledges charged, vendor paid

export type Severity = 'low' | 'medium' | 'high' | 'urgent'

export interface Mosque {
  id: string
  name: string
  district: string
  city: string
  distanceKm: number
}

export interface Offer {
  id: string
  vendorId: string
  vendorName: string
  rating: number // 0..5
  jobsDone: number
  price: number // SAR
  etaDays: number
  aiScore?: number // 0..100, set when AI ranks
  selected?: boolean
}

export interface Pledge {
  id: string
  donorName: string
  amount: number
  charged: boolean
}

export interface Problem {
  id: string
  title: string
  description: string // AI-generated, human-editable
  categoryKey: string
  severity: Severity
  status: Status
  mosqueId: string
  duplicateOfId?: string
  reportedByName: string
  createdAtLabel: string
  offers: Offer[]
  selectedOfferId?: string
  fundingGoal?: number
  pledges: Pledge[]
}

export type Role = 'reporter' | 'imam' | 'vendor' | 'donor'
