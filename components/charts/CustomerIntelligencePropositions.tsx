'use client'

import React, { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

// Data interface for the propositions
interface PropositionData {
  sNo: number
  // Proposition 1 fields - Basic Customer Info
  companyName?: string
  industry?: string
  region?: string
  country?: string
  contactPerson?: string
  email?: string
  phone?: string

  // Proposition 2 fields - Product/Service Details
  productCategory?: string
  serviceType?: string
  annualVolume?: string
  contractValue?: string
  startDate?: string
  endDate?: string

  // Proposition 3 fields - Performance Metrics
  satisfactionScore?: string
  renewalRate?: string
  growthRate?: string
  priority?: string
  lastContactDate?: string
  notes?: string
}

// Sample data - Replace with your actual data
const sampleData: PropositionData[] = [
  {
    sNo: 1,
    companyName: 'Sample Company A',
    industry: 'Food Processing',
    region: 'North America',
    country: 'USA',
    contactPerson: 'John Doe',
    email: 'john.doe@samplea.com',
    phone: '+1-555-0100',
    productCategory: 'Packaging Machinery',
    serviceType: 'Installation & Maintenance',
    annualVolume: '500 units',
    contractValue: '$2.5M',
    startDate: '2023-01',
    endDate: '2025-12',
    satisfactionScore: '4.5/5',
    renewalRate: '95%',
    growthRate: '15%',
    priority: 'High',
    lastContactDate: '2024-01-15',
    notes: 'Key account, strong relationship'
  },
  {
    sNo: 2,
    companyName: 'Sample Company B',
    industry: 'Beverage',
    region: 'Europe',
    country: 'Germany',
    contactPerson: 'Maria Schmidt',
    email: 'maria.schmidt@sampleb.com',
    phone: '+49-555-0200',
    productCategory: 'Sorting Equipment',
    serviceType: 'Full Service Contract',
    annualVolume: '300 units',
    contractValue: '$1.8M',
    startDate: '2022-06',
    endDate: '2025-06',
    satisfactionScore: '4.2/5',
    renewalRate: '88%',
    growthRate: '10%',
    priority: 'Medium',
    lastContactDate: '2024-01-20',
    notes: 'Expanding operations'
  },
  {
    sNo: 3,
    companyName: 'Sample Company C',
    industry: 'Confectionery',
    region: 'Asia Pacific',
    country: 'China',
    contactPerson: 'Li Wei',
    email: 'li.wei@samplec.com',
    phone: '+86-555-0300',
    productCategory: 'Processing Lines',
    serviceType: 'Premium Support',
    annualVolume: '800 units',
    contractValue: '$4.2M',
    startDate: '2023-03',
    endDate: '2026-03',
    satisfactionScore: '4.8/5',
    renewalRate: '98%',
    growthRate: '25%',
    priority: 'High',
    lastContactDate: '2024-01-25',
    notes: 'Largest client in APAC region'
  },
  {
    sNo: 4,
    companyName: 'Sample Company D',
    industry: 'Snacks',
    region: 'South America',
    country: 'Brazil',
    contactPerson: 'Carlos Silva',
    email: 'carlos.silva@sampled.com',
    phone: '+55-555-0400',
    productCategory: 'Packaging Systems',
    serviceType: 'Standard Support',
    annualVolume: '250 units',
    contractValue: '$1.2M',
    startDate: '2023-09',
    endDate: '2025-09',
    satisfactionScore: '4.0/5',
    renewalRate: '82%',
    growthRate: '8%',
    priority: 'Medium',
    lastContactDate: '2024-01-10',
    notes: 'Growing market potential'
  },
  {
    sNo: 5,
    companyName: 'Sample Company E',
    industry: 'Dairy',
    region: 'Middle East',
    country: 'UAE',
    contactPerson: 'Ahmed Hassan',
    email: 'ahmed.hassan@samplee.com',
    phone: '+971-555-0500',
    productCategory: 'Complete Solutions',
    serviceType: 'Enterprise Package',
    annualVolume: '600 units',
    contractValue: '$3.5M',
    startDate: '2022-12',
    endDate: '2025-12',
    satisfactionScore: '4.6/5',
    renewalRate: '92%',
    growthRate: '18%',
    priority: 'High',
    lastContactDate: '2024-01-28',
    notes: 'Strategic partnership'
  }
]

interface PrepositionProps {
  title: string
  isOpen: boolean
  onToggle: () => void
  children: React.ReactNode
}

function Preposition({ title, isOpen, onToggle, children }: PrepositionProps) {
  return (
    <div className="border border-gray-300 rounded-lg overflow-hidden mb-4">
      <button
        onClick={onToggle}
        className="w-full px-4 py-3 bg-gray-50 hover:bg-gray-100 flex items-center justify-between transition-colors"
      >
        <span className="font-semibold text-black text-left">{title}</span>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-black" />
        ) : (
          <ChevronDown className="h-5 w-5 text-black" />
        )}
      </button>
      {isOpen && (
        <div className="p-4 bg-white">
          {children}
        </div>
      )}
    </div>
  )
}

interface CustomerIntelligencePropositionsProps {
  title?: string
  height?: number
}

export default function CustomerIntelligencePropositions({
  title = 'Customer Intelligence - Propositions',
  height = 600
}: CustomerIntelligencePropositionsProps) {
  const [openPreposition, setOpenPreposition] = useState<number | null>(1)

  const togglePreposition = (num: number) => {
    setOpenPreposition(openPreposition === num ? null : num)
  }

  const renderProposition1Table = () => {
    return (
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr>
              <th rowSpan={2} className="border border-gray-300 px-4 py-3 bg-gray-100 text-black text-sm font-semibold">
                S.No.
              </th>
              <th colSpan={4} className="border border-gray-300 px-4 py-3 text-black text-sm font-semibold" style={{ backgroundColor: '#B8D4E8' }}>
                Company Information
              </th>
              <th colSpan={3} className="border border-gray-300 px-4 py-3 text-black text-sm font-semibold" style={{ backgroundColor: '#C8E6C9' }}>
                Contact Details
              </th>
            </tr>
            <tr>
              <th className="border border-gray-300 px-4 py-2 text-black text-xs" style={{ backgroundColor: '#B8D4E8' }}>Company Name</th>
              <th className="border border-gray-300 px-4 py-2 text-black text-xs" style={{ backgroundColor: '#B8D4E8' }}>Industry</th>
              <th className="border border-gray-300 px-4 py-2 text-black text-xs" style={{ backgroundColor: '#B8D4E8' }}>Region</th>
              <th className="border border-gray-300 px-4 py-2 text-black text-xs" style={{ backgroundColor: '#B8D4E8' }}>Country</th>
              <th className="border border-gray-300 px-4 py-2 text-black text-xs" style={{ backgroundColor: '#C8E6C9' }}>Contact Person</th>
              <th className="border border-gray-300 px-4 py-2 text-black text-xs" style={{ backgroundColor: '#C8E6C9' }}>Email</th>
              <th className="border border-gray-300 px-4 py-2 text-black text-xs" style={{ backgroundColor: '#C8E6C9' }}>Phone</th>
            </tr>
          </thead>
          <tbody>
            {sampleData.map((row, index) => (
              <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="border border-gray-300 px-4 py-2 text-black text-sm text-center">{row.sNo}</td>
                <td className="border border-gray-300 px-4 py-2 text-black text-sm">{row.companyName}</td>
                <td className="border border-gray-300 px-4 py-2 text-black text-sm">{row.industry}</td>
                <td className="border border-gray-300 px-4 py-2 text-black text-sm">{row.region}</td>
                <td className="border border-gray-300 px-4 py-2 text-black text-sm">{row.country}</td>
                <td className="border border-gray-300 px-4 py-2 text-black text-sm">{row.contactPerson}</td>
                <td className="border border-gray-300 px-4 py-2 text-black text-sm">{row.email}</td>
                <td className="border border-gray-300 px-4 py-2 text-black text-sm">{row.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  const renderProposition2Table = () => {
    return (
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr>
              <th rowSpan={2} className="border border-gray-300 px-4 py-3 bg-gray-100 text-black text-sm font-semibold">
                S.No.
              </th>
              <th colSpan={2} className="border border-gray-300 px-4 py-3 text-black text-sm font-semibold" style={{ backgroundColor: '#B8D4E8' }}>
                Basic Info
              </th>
              <th colSpan={6} className="border border-gray-300 px-4 py-3 text-black text-sm font-semibold" style={{ backgroundColor: '#FFE0B2' }}>
                Product & Service Details
              </th>
            </tr>
            <tr>
              <th className="border border-gray-300 px-4 py-2 text-black text-xs" style={{ backgroundColor: '#B8D4E8' }}>Company Name</th>
              <th className="border border-gray-300 px-4 py-2 text-black text-xs" style={{ backgroundColor: '#B8D4E8' }}>Industry</th>
              <th className="border border-gray-300 px-4 py-2 text-black text-xs" style={{ backgroundColor: '#FFE0B2' }}>Product Category</th>
              <th className="border border-gray-300 px-4 py-2 text-black text-xs" style={{ backgroundColor: '#FFE0B2' }}>Service Type</th>
              <th className="border border-gray-300 px-4 py-2 text-black text-xs" style={{ backgroundColor: '#FFE0B2' }}>Annual Volume</th>
              <th className="border border-gray-300 px-4 py-2 text-black text-xs" style={{ backgroundColor: '#FFE0B2' }}>Contract Value</th>
              <th className="border border-gray-300 px-4 py-2 text-black text-xs" style={{ backgroundColor: '#FFE0B2' }}>Start Date</th>
              <th className="border border-gray-300 px-4 py-2 text-black text-xs" style={{ backgroundColor: '#FFE0B2' }}>End Date</th>
            </tr>
          </thead>
          <tbody>
            {sampleData.map((row, index) => (
              <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="border border-gray-300 px-4 py-2 text-black text-sm text-center">{row.sNo}</td>
                <td className="border border-gray-300 px-4 py-2 text-black text-sm">{row.companyName}</td>
                <td className="border border-gray-300 px-4 py-2 text-black text-sm">{row.industry}</td>
                <td className="border border-gray-300 px-4 py-2 text-black text-sm">{row.productCategory}</td>
                <td className="border border-gray-300 px-4 py-2 text-black text-sm">{row.serviceType}</td>
                <td className="border border-gray-300 px-4 py-2 text-black text-sm">{row.annualVolume}</td>
                <td className="border border-gray-300 px-4 py-2 text-black text-sm">{row.contractValue}</td>
                <td className="border border-gray-300 px-4 py-2 text-black text-sm">{row.startDate}</td>
                <td className="border border-gray-300 px-4 py-2 text-black text-sm">{row.endDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  const renderProposition3Table = () => {
    return (
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr>
              <th rowSpan={2} className="border border-gray-300 px-4 py-3 bg-gray-100 text-black text-sm font-semibold">
                S.No.
              </th>
              <th colSpan={2} className="border border-gray-300 px-4 py-3 text-black text-sm font-semibold" style={{ backgroundColor: '#B8D4E8' }}>
                Basic Info
              </th>
              <th colSpan={6} className="border border-gray-300 px-4 py-3 text-black text-sm font-semibold" style={{ backgroundColor: '#E1BEE7' }}>
                Performance Metrics & Notes
              </th>
            </tr>
            <tr>
              <th className="border border-gray-300 px-4 py-2 text-black text-xs" style={{ backgroundColor: '#B8D4E8' }}>Company Name</th>
              <th className="border border-gray-300 px-4 py-2 text-black text-xs" style={{ backgroundColor: '#B8D4E8' }}>Industry</th>
              <th className="border border-gray-300 px-4 py-2 text-black text-xs" style={{ backgroundColor: '#E1BEE7' }}>Satisfaction Score</th>
              <th className="border border-gray-300 px-4 py-2 text-black text-xs" style={{ backgroundColor: '#E1BEE7' }}>Renewal Rate</th>
              <th className="border border-gray-300 px-4 py-2 text-black text-xs" style={{ backgroundColor: '#E1BEE7' }}>Growth Rate</th>
              <th className="border border-gray-300 px-4 py-2 text-black text-xs" style={{ backgroundColor: '#E1BEE7' }}>Priority</th>
              <th className="border border-gray-300 px-4 py-2 text-black text-xs" style={{ backgroundColor: '#E1BEE7' }}>Last Contact</th>
              <th className="border border-gray-300 px-4 py-2 text-black text-xs" style={{ backgroundColor: '#E1BEE7' }}>Notes</th>
            </tr>
          </thead>
          <tbody>
            {sampleData.map((row, index) => (
              <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="border border-gray-300 px-4 py-2 text-black text-sm text-center">{row.sNo}</td>
                <td className="border border-gray-300 px-4 py-2 text-black text-sm">{row.companyName}</td>
                <td className="border border-gray-300 px-4 py-2 text-black text-sm">{row.industry}</td>
                <td className="border border-gray-300 px-4 py-2 text-black text-sm">{row.satisfactionScore}</td>
                <td className="border border-gray-300 px-4 py-2 text-black text-sm">{row.renewalRate}</td>
                <td className="border border-gray-300 px-4 py-2 text-black text-sm">{row.growthRate}</td>
                <td className="border border-gray-300 px-4 py-2 text-black text-sm">
                  <span className={`px-2 py-1 rounded text-xs ${
                    row.priority === 'High' ? 'bg-red-100 text-red-800' :
                    row.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {row.priority}
                  </span>
                </td>
                <td className="border border-gray-300 px-4 py-2 text-black text-sm">{row.lastContactDate}</td>
                <td className="border border-gray-300 px-4 py-2 text-black text-sm">{row.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  return (
    <div className="w-full" style={{ minHeight: `${height}px` }}>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-black mb-2">{title}</h2>
        <p className="text-sm text-gray-600">
          Explore customer data across three detailed propositions with expandable tables
        </p>
      </div>

      <div className="space-y-4">
        <Preposition
          title="Proposition 1 - Basic Information"
          isOpen={openPreposition === 1}
          onToggle={() => togglePreposition(1)}
        >
          {renderProposition1Table()}
        </Preposition>

        <Preposition
          title="Proposition 2 - Product & Service Details"
          isOpen={openPreposition === 2}
          onToggle={() => togglePreposition(2)}
        >
          {renderProposition2Table()}
        </Preposition>

        <Preposition
          title="Proposition 3 - Performance Metrics"
          isOpen={openPreposition === 3}
          onToggle={() => togglePreposition(3)}
        >
          {renderProposition3Table()}
        </Preposition>
      </div>
    </div>
  )
}
