'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface CustomerData {
  // Proposition 1 fields
  sNo: number
  customerCompanyName: string
  typeOfBusiness: string
  primaryFoodProductType: string
  facilityType: string
  installedSortingCapacity: string
  numberOfSortingLines: number
  keyContactPerson: string
  designationRole: string
  emailAddress: string
  phoneWhatsApp: string
  linkedInProfile: string
  websiteUrl: string

  // Proposition 2 additional fields
  annualProcurementBudget?: string
  preferredProcurementModel?: string
  avgProcurementLeadTime?: string
  replacementCycle?: string

  // Proposition 3 additional fields
  levelOfAutomation?: string
  aiMachineVisionAdoption?: string
  roboticsAdoption?: string
  predictiveMaintenance?: string
  remoteMonitoringCapability?: string
  plannedCapacityExpansion?: string
  expectedNewEquipment?: string
  newFacilityLaunchPlans?: string
  newFacilityConstruction?: string
  customerBenchmarking?: string
  additionalComments?: string
}

// Sample data
const sampleCustomerData: CustomerData[] = [
  {
    sNo: 1,
    customerCompanyName: 'ABC Fresh Produce Ltd',
    typeOfBusiness: 'Food Processor',
    primaryFoodProductType: 'Fruits & Vegetables',
    facilityType: 'Processing Plant',
    installedSortingCapacity: '10 tons/hour',
    numberOfSortingLines: 3,
    keyContactPerson: 'John Smith',
    designationRole: 'Operations Manager',
    emailAddress: 'john.smith@abcfresh.com',
    phoneWhatsApp: '+1-555-0100',
    linkedInProfile: 'linkedin.com/in/johnsmith',
    websiteUrl: 'www.abcfresh.com',
    annualProcurementBudget: '$500,000',
    preferredProcurementModel: 'OEM Direct',
    avgProcurementLeadTime: '12 weeks',
    replacementCycle: '7 years',
    levelOfAutomation: 'Semi Automatic',
    aiMachineVisionAdoption: 'Yes',
    roboticsAdoption: 'Medium',
    predictiveMaintenance: 'Low',
    remoteMonitoringCapability: 'No',
    plannedCapacityExpansion: 'Premium',
    expectedNewEquipment: '2 sorting lines',
    newFacilityLaunchPlans: 'Premium snacks facility',
    newFacilityConstruction: 'Yes',
    customerBenchmarking: 'High potential customer',
    additionalComments: 'Follow up Q2 2024'
  },
  {
    sNo: 2,
    customerCompanyName: 'Global Grains Co',
    typeOfBusiness: 'Agribusiness Operator',
    primaryFoodProductType: 'Grains & Pulses',
    facilityType: 'Sorting Center',
    installedSortingCapacity: '15 tons/hour',
    numberOfSortingLines: 5,
    keyContactPerson: 'Sarah Johnson',
    designationRole: 'Plant Director',
    emailAddress: 'sarah.j@globalgrains.com',
    phoneWhatsApp: '+1-555-0200',
    linkedInProfile: 'linkedin.com/in/sarahjohnson',
    websiteUrl: 'www.globalgrains.com',
    annualProcurementBudget: '$750,000',
    preferredProcurementModel: 'Distributor',
    avgProcurementLeadTime: '16 weeks',
    replacementCycle: '10 years',
    levelOfAutomation: 'Fully Automatic',
    aiMachineVisionAdoption: 'Yes',
    roboticsAdoption: 'High',
    predictiveMaintenance: 'Medium',
    remoteMonitoringCapability: 'Yes',
    plannedCapacityExpansion: 'Volume',
    expectedNewEquipment: '3 sorting systems',
    newFacilityLaunchPlans: 'Organic grains facility',
    newFacilityConstruction: 'Yes',
    customerBenchmarking: 'Strategic partner potential',
    additionalComments: 'Interested in AI solutions'
  },
  {
    sNo: 3,
    customerCompanyName: 'Premium Nuts Ltd',
    typeOfBusiness: 'Food Processor',
    primaryFoodProductType: 'Nuts & Dates',
    facilityType: 'Processing Plant',
    installedSortingCapacity: '5 tons/hour',
    numberOfSortingLines: 2,
    keyContactPerson: 'Michael Brown',
    designationRole: 'Technical Manager',
    emailAddress: 'm.brown@premiumnuts.com',
    phoneWhatsApp: '+1-555-0300',
    linkedInProfile: 'linkedin.com/in/michaelbrown',
    websiteUrl: 'www.premiumnuts.com',
    annualProcurementBudget: '$300,000',
    preferredProcurementModel: 'System Integrator',
    avgProcurementLeadTime: '8 weeks',
    replacementCycle: '5 years',
    levelOfAutomation: 'Manual',
    aiMachineVisionAdoption: 'No',
    roboticsAdoption: 'Low',
    predictiveMaintenance: 'Low',
    remoteMonitoringCapability: 'No',
    plannedCapacityExpansion: 'Premium',
    expectedNewEquipment: '1 sorting line',
    newFacilityLaunchPlans: 'Functional foods unit',
    newFacilityConstruction: 'No',
    customerBenchmarking: 'Medium potential',
    additionalComments: 'Budget constraints'
  },
  {
    sNo: 4,
    customerCompanyName: 'Fresh Valley Packagers',
    typeOfBusiness: 'Packager',
    primaryFoodProductType: 'Fruits & Vegetables',
    facilityType: 'Packaging Center',
    installedSortingCapacity: '8 tons/hour',
    numberOfSortingLines: 3,
    keyContactPerson: 'Emily Davis',
    designationRole: 'Procurement Head',
    emailAddress: 'emily.d@freshvalley.com',
    phoneWhatsApp: '+1-555-0400',
    linkedInProfile: 'linkedin.com/in/emilydavis',
    websiteUrl: 'www.freshvalley.com',
    annualProcurementBudget: '$400,000',
    preferredProcurementModel: 'OEM Direct',
    avgProcurementLeadTime: '10 weeks',
    replacementCycle: '8 years',
    levelOfAutomation: 'Semi Automatic',
    aiMachineVisionAdoption: 'Yes',
    roboticsAdoption: 'Medium',
    predictiveMaintenance: 'Medium',
    remoteMonitoringCapability: 'Yes',
    plannedCapacityExpansion: 'Volume',
    expectedNewEquipment: '2 packaging lines',
    newFacilityLaunchPlans: 'Ready-to-eat salads',
    newFacilityConstruction: 'Yes',
    customerBenchmarking: 'High growth potential',
    additionalComments: 'Expanding rapidly'
  },
  {
    sNo: 5,
    customerCompanyName: 'AgriTech Distribution',
    typeOfBusiness: 'Distributor',
    primaryFoodProductType: 'Grains & Pulses',
    facilityType: 'Distribution Center',
    installedSortingCapacity: '20 tons/hour',
    numberOfSortingLines: 6,
    keyContactPerson: 'Robert Williams',
    designationRole: 'Supply Chain Manager',
    emailAddress: 'r.williams@agritech.com',
    phoneWhatsApp: '+1-555-0500',
    linkedInProfile: 'linkedin.com/in/robertwilliams',
    websiteUrl: 'www.agritech.com',
    annualProcurementBudget: '$1,000,000',
    preferredProcurementModel: 'Multi-vendor',
    avgProcurementLeadTime: '14 weeks',
    replacementCycle: '12 years',
    levelOfAutomation: 'Fully Automatic',
    aiMachineVisionAdoption: 'Yes',
    roboticsAdoption: 'High',
    predictiveMaintenance: 'High',
    remoteMonitoringCapability: 'Yes',
    plannedCapacityExpansion: 'Volume',
    expectedNewEquipment: '4 sorting systems',
    newFacilityLaunchPlans: 'Regional hub expansion',
    newFacilityConstruction: 'Yes',
    customerBenchmarking: 'Key account',
    additionalComments: 'Long-term partnership opportunity'
  },
  {
    sNo: 6,
    customerCompanyName: 'Tropical Fruits Processors',
    typeOfBusiness: 'Food Processor',
    primaryFoodProductType: 'Fruits & Vegetables',
    facilityType: 'Processing Plant',
    installedSortingCapacity: '12 tons/hour',
    numberOfSortingLines: 4,
    keyContactPerson: 'Maria Garcia',
    designationRole: 'Production Manager',
    emailAddress: 'm.garcia@tropicalfruits.com',
    phoneWhatsApp: '+1-555-0600',
    linkedInProfile: 'linkedin.com/in/mariagarcia',
    websiteUrl: 'www.tropicalfruits.com',
    annualProcurementBudget: '$600,000',
    preferredProcurementModel: 'OEM Direct',
    avgProcurementLeadTime: '11 weeks',
    replacementCycle: '8 years',
    levelOfAutomation: 'Semi Automatic',
    aiMachineVisionAdoption: 'No',
    roboticsAdoption: 'Low',
    predictiveMaintenance: 'Low',
    remoteMonitoringCapability: 'No',
    plannedCapacityExpansion: 'Premium',
    expectedNewEquipment: '2 sorting lines',
    newFacilityLaunchPlans: 'Exotic fruits processing',
    newFacilityConstruction: 'No',
    customerBenchmarking: 'Medium potential',
    additionalComments: 'Exploring automation options'
  },
  {
    sNo: 7,
    customerCompanyName: 'Heritage Grains Company',
    typeOfBusiness: 'Agribusiness Operator',
    primaryFoodProductType: 'Grains & Pulses',
    facilityType: 'Sorting Center',
    installedSortingCapacity: '18 tons/hour',
    numberOfSortingLines: 7,
    keyContactPerson: 'David Chen',
    designationRole: 'Operations Director',
    emailAddress: 'd.chen@heritagegrains.com',
    phoneWhatsApp: '+1-555-0700',
    linkedInProfile: 'linkedin.com/in/davidchen',
    websiteUrl: 'www.heritagegrains.com',
    annualProcurementBudget: '$850,000',
    preferredProcurementModel: 'Distributor',
    avgProcurementLeadTime: '15 weeks',
    replacementCycle: '10 years',
    levelOfAutomation: 'Fully Automatic',
    aiMachineVisionAdoption: 'Yes',
    roboticsAdoption: 'High',
    predictiveMaintenance: 'Medium',
    remoteMonitoringCapability: 'Yes',
    plannedCapacityExpansion: 'Volume',
    expectedNewEquipment: '3 sorting systems',
    newFacilityLaunchPlans: 'Ancient grains facility',
    newFacilityConstruction: 'Yes',
    customerBenchmarking: 'High potential',
    additionalComments: 'Focus on specialty grains'
  },
  {
    sNo: 8,
    customerCompanyName: 'Snack Pack Solutions',
    typeOfBusiness: 'Packager',
    primaryFoodProductType: 'Nuts & Dates',
    facilityType: 'Packaging Center',
    installedSortingCapacity: '6 tons/hour',
    numberOfSortingLines: 2,
    keyContactPerson: 'Lisa Anderson',
    designationRole: 'Quality Manager',
    emailAddress: 'l.anderson@snackpack.com',
    phoneWhatsApp: '+1-555-0800',
    linkedInProfile: 'linkedin.com/in/lisaanderson',
    websiteUrl: 'www.snackpack.com',
    annualProcurementBudget: '$350,000',
    preferredProcurementModel: 'System Integrator',
    avgProcurementLeadTime: '9 weeks',
    replacementCycle: '6 years',
    levelOfAutomation: 'Manual',
    aiMachineVisionAdoption: 'No',
    roboticsAdoption: 'Low',
    predictiveMaintenance: 'Low',
    remoteMonitoringCapability: 'No',
    plannedCapacityExpansion: 'Premium',
    expectedNewEquipment: '1 packaging line',
    newFacilityLaunchPlans: 'Healthy snacks unit',
    newFacilityConstruction: 'No',
    customerBenchmarking: 'Medium potential',
    additionalComments: 'Price sensitive'
  },
  {
    sNo: 9,
    customerCompanyName: 'FreshPro Logistics',
    typeOfBusiness: 'Distributor',
    primaryFoodProductType: 'Fruits & Vegetables',
    facilityType: 'Distribution Center',
    installedSortingCapacity: '25 tons/hour',
    numberOfSortingLines: 8,
    keyContactPerson: 'James Taylor',
    designationRole: 'VP Operations',
    emailAddress: 'j.taylor@freshpro.com',
    phoneWhatsApp: '+1-555-0900',
    linkedInProfile: 'linkedin.com/in/jamestaylor',
    websiteUrl: 'www.freshpro.com',
    annualProcurementBudget: '$1,200,000',
    preferredProcurementModel: 'OEM Direct',
    avgProcurementLeadTime: '16 weeks',
    replacementCycle: '12 years',
    levelOfAutomation: 'Fully Automatic',
    aiMachineVisionAdoption: 'Yes',
    roboticsAdoption: 'High',
    predictiveMaintenance: 'High',
    remoteMonitoringCapability: 'Yes',
    plannedCapacityExpansion: 'Volume',
    expectedNewEquipment: '5 sorting systems',
    newFacilityLaunchPlans: 'Multi-regional hubs',
    newFacilityConstruction: 'Yes',
    customerBenchmarking: 'Key strategic account',
    additionalComments: 'Rapid expansion plans'
  },
  {
    sNo: 10,
    customerCompanyName: 'Organic Harvest Co',
    typeOfBusiness: 'Food Processor',
    primaryFoodProductType: 'Grains & Pulses',
    facilityType: 'Processing Plant',
    installedSortingCapacity: '9 tons/hour',
    numberOfSortingLines: 3,
    keyContactPerson: 'Patricia Lee',
    designationRole: 'Plant Manager',
    emailAddress: 'p.lee@organicharvest.com',
    phoneWhatsApp: '+1-555-1000',
    linkedInProfile: 'linkedin.com/in/patricialee',
    websiteUrl: 'www.organicharvest.com',
    annualProcurementBudget: '$450,000',
    preferredProcurementModel: 'Distributor',
    avgProcurementLeadTime: '10 weeks',
    replacementCycle: '7 years',
    levelOfAutomation: 'Semi Automatic',
    aiMachineVisionAdoption: 'Yes',
    roboticsAdoption: 'Medium',
    predictiveMaintenance: 'Low',
    remoteMonitoringCapability: 'No',
    plannedCapacityExpansion: 'Premium',
    expectedNewEquipment: '2 sorting lines',
    newFacilityLaunchPlans: 'Certified organic facility',
    newFacilityConstruction: 'Yes',
    customerBenchmarking: 'High potential - niche segment',
    additionalComments: 'Sustainability focused'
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
    <div className="border border-gray-200 rounded-lg mb-4">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-4 bg-white hover:bg-gray-50 rounded-lg transition-colors"
      >
        <span className="text-lg font-semibold text-black">{title}</span>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-gray-500" />
        ) : (
          <ChevronDown className="h-5 w-5 text-gray-500" />
        )}
      </button>
      {isOpen && (
        <div className="px-2 pb-4 bg-white rounded-b-lg">
          {children}
        </div>
      )}
    </div>
  )
}

interface CustomerIntelligenceDatabaseProps {
  title?: string
  height?: number
}

export default function CustomerIntelligenceDatabase({ title }: CustomerIntelligenceDatabaseProps) {
  const [openPreposition, setOpenPreposition] = useState<number | null>(1)

  const togglePreposition = (num: number) => {
    setOpenPreposition(openPreposition === num ? null : num)
  }

  // Proposition 1 Table - Customer Information + Contact Details
  const renderProposition1Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={7} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={6} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
          </tr>
          <tr className="bg-gray-100">
            {/* Customer Information */}
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[60px]">
              S.No.
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
              Customer/Company Name
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">
              <div>Type of Business</div>
              <div className="font-normal text-[10px] text-gray-600">(Food Processor, Agribusiness Operator, Packager, Distributor)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
              <div>Primary Food Product Type</div>
              <div className="font-normal text-[10px] text-gray-600">(Fruits & Vegetables, Grains & Pulses, Nuts & Dates)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
              <div>Facility Type</div>
              <div className="font-normal text-[10px] text-gray-600">(Processing Plant, Sorting Center, Packaging Center, Distribution Center, Packaging...)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">
              <div>Installed Sorting Capacity</div>
              <div className="font-normal text-[10px] text-gray-600">(Tons per Hour)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[130px]">
              Number of Sorting Lines
            </th>
            {/* Contact Details */}
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[130px]">
              Key Contact Person
            </th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[150px]">
              Designation/Role
            </th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[150px]">
              Email Address
            </th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[140px]">
              Phone/WhatsApp Number
            </th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[150px]">
              LinkedIn Profile
            </th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[130px]">
              Website URL
            </th>
          </tr>
        </thead>
        <tbody>
          {sampleCustomerData.map((customer, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{customer.sNo}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.customerCompanyName}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.typeOfBusiness}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.primaryFoodProductType}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.facilityType}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.installedSortingCapacity}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{customer.numberOfSortingLines}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyContactPerson}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.designationRole}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`mailto:${customer.emailAddress}`}>{customer.emailAddress}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.phoneWhatsApp}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`https://${customer.linkedInProfile}`} target="_blank" rel="noopener noreferrer">{customer.linkedInProfile}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`https://${customer.websiteUrl}`} target="_blank" rel="noopener noreferrer">{customer.websiteUrl}</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  // Proposition 2 Table - All of Proposition 1 + Procurement & Purchase Metrics
  const renderProposition2Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={7} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={6} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
            <th colSpan={4} className="bg-[#FFB6C1] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Procurement & Purchase Metrics
            </th>
          </tr>
          <tr className="bg-gray-100">
            {/* Customer Information */}
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[60px]">S.No.</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Customer/Company Name</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">
              <div>Type of Business</div>
              <div className="font-normal text-[10px] text-gray-600">(Food Processor, Agribusiness Operator, Packager, Distributor)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
              <div>Primary Food Product Type</div>
              <div className="font-normal text-[10px] text-gray-600">(Fruits & Vegetables, Grains & Pulses, Nuts & Dates)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
              <div>Facility Type</div>
              <div className="font-normal text-[10px] text-gray-600">(Processing Plant, Sorting Center, Packaging Center, Distribution Center, Packaging...)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">
              <div>Installed Sorting Capacity</div>
              <div className="font-normal text-[10px] text-gray-600">(Tons per Hour)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[130px]">Number of Sorting Lines</th>
            {/* Contact Details */}
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[130px]">Key Contact Person</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[150px]">Designation/Role</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[150px]">Email Address</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[140px]">Phone/WhatsApp Number</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[150px]">LinkedIn Profile</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[130px]">Website URL</th>
            {/* Procurement & Purchase Metrics */}
            <th className="bg-[#FFB6C1] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
              <div>Annual Sorting Machine Procurement Budget</div>
              <div className="font-normal text-[10px] text-gray-600">(US$)</div>
            </th>
            <th className="bg-[#FFB6C1] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Preferred Procurement Model</div>
              <div className="font-normal text-[10px] text-gray-600">(OEM Direct, Distributor, System...)</div>
            </th>
            <th className="bg-[#FFB6C1] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
              <div>Average Procurement Lead Time</div>
              <div className="font-normal text-[10px] text-gray-600">(Weeks)</div>
            </th>
            <th className="bg-[#FFB6C1] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
              <div>Replacement Cycle of Machinery</div>
              <div className="font-normal text-[10px] text-gray-600">(Years)</div>
            </th>
          </tr>
        </thead>
        <tbody>
          {sampleCustomerData.map((customer, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{customer.sNo}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.customerCompanyName}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.typeOfBusiness}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.primaryFoodProductType}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.facilityType}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.installedSortingCapacity}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{customer.numberOfSortingLines}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyContactPerson}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.designationRole}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`mailto:${customer.emailAddress}`}>{customer.emailAddress}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.phoneWhatsApp}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`https://${customer.linkedInProfile}`} target="_blank" rel="noopener noreferrer">{customer.linkedInProfile}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`https://${customer.websiteUrl}`} target="_blank" rel="noopener noreferrer">{customer.websiteUrl}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.annualProcurementBudget}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.preferredProcurementModel}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.avgProcurementLeadTime}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.replacementCycle}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  // Proposition 3 Table - All of Proposition 2 + Digital & Technology + Future Demand + CMI Insights
  const renderProposition3Table = () => (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={7} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={6} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
            <th colSpan={4} className="bg-[#FFB6C1] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Procurement & Purchase Metrics
            </th>
            <th colSpan={5} className="bg-[#E6E6FA] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Digital & Technology Adoption Metrics
            </th>
            <th colSpan={4} className="bg-[#98FB98] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Future Demand & Expansion Metrics
            </th>
            <th colSpan={2} className="bg-[#FFE4B5] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              CMI Insights
            </th>
          </tr>
          <tr className="bg-gray-100">
            {/* Customer Information */}
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[60px]">S.No.</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">Customer/Company Name</th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">
              <div>Type of Business</div>
              <div className="font-normal text-[10px] text-gray-600">(Food Processor, Agribusiness Operator, Packager, Distributor)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
              <div>Primary Food Product Type</div>
              <div className="font-normal text-[10px] text-gray-600">(Fruits & Vegetables, Grains & Pulses, Nuts & Dates)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
              <div>Facility Type</div>
              <div className="font-normal text-[10px] text-gray-600">(Processing Plant, Sorting Center, Packaging Center, Distribution Center, Packaging...)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">
              <div>Installed Sorting Capacity</div>
              <div className="font-normal text-[10px] text-gray-600">(Tons per Hour)</div>
            </th>
            <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[130px]">Number of Sorting Lines</th>
            {/* Contact Details */}
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[130px]">Key Contact Person</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[150px]">Designation/Role</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[150px]">Email Address</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[140px]">Phone/WhatsApp Number</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[150px]">LinkedIn Profile</th>
            <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black whitespace-nowrap min-w-[130px]">Website URL</th>
            {/* Procurement & Purchase Metrics */}
            <th className="bg-[#FFB6C1] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
              <div>Annual Sorting Machine Procurement Budget</div>
              <div className="font-normal text-[10px] text-gray-600">(US$)</div>
            </th>
            <th className="bg-[#FFB6C1] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Preferred Procurement Model</div>
              <div className="font-normal text-[10px] text-gray-600">(OEM Direct, Distributor, System...)</div>
            </th>
            <th className="bg-[#FFB6C1] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
              <div>Average Procurement Lead Time</div>
              <div className="font-normal text-[10px] text-gray-600">(Weeks)</div>
            </th>
            <th className="bg-[#FFB6C1] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
              <div>Replacement Cycle of Machinery</div>
              <div className="font-normal text-[10px] text-gray-600">(Years)</div>
            </th>
            {/* Digital & Technology Adoption Metrics */}
            <th className="bg-[#E6E6FA] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">
              <div>Level of Automation</div>
              <div className="font-normal text-[10px] text-gray-600">(Manual, Semi Automatic, Fully...)</div>
            </th>
            <th className="bg-[#E6E6FA] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
              <div>AI or Machine Vision Adoption</div>
              <div className="font-normal text-[10px] text-gray-600">(Yes or No)</div>
            </th>
            <th className="bg-[#E6E6FA] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">
              <div>Robotics Adoption</div>
              <div className="font-normal text-[10px] text-gray-600">(Low, Medium, High)</div>
            </th>
            <th className="bg-[#E6E6FA] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
              <div>Predictive Maintenance Tools</div>
              <div className="font-normal text-[10px] text-gray-600">(Low, Medium, High)</div>
            </th>
            <th className="bg-[#E6E6FA] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Remote Monitoring and Diagnostics Capability</div>
              <div className="font-normal text-[10px] text-gray-600">(Yes or No)</div>
            </th>
            {/* Future Demand & Expansion Metrics */}
            <th className="bg-[#98FB98] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Planned Capacity Expansion in Next 3 Years</div>
              <div className="font-normal text-[10px] text-gray-600">(Premium vs Volume)</div>
            </th>
            <th className="bg-[#98FB98] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">
              <div>Expected New Equipment or System Purchases in Next 3 Years</div>
            </th>
            <th className="bg-[#98FB98] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>New Facility Launch Plans</div>
              <div className="font-normal text-[10px] text-gray-600">(Premium snacks, functional...)</div>
            </th>
            <th className="bg-[#98FB98] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
              <div>New Facility Construction Planned</div>
              <div className="font-normal text-[10px] text-gray-600">(Yes or No)</div>
            </th>
            {/* CMI Insights */}
            <th className="bg-[#FFE4B5] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
              <div>Customer Benchmarking</div>
              <div className="font-normal text-[10px] text-gray-600">(Potential Customers)</div>
            </th>
            <th className="bg-[#FFE4B5] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">
              <div>Additional comments/Next Steps by CMI</div>
            </th>
          </tr>
        </thead>
        <tbody>
          {sampleCustomerData.map((customer, index) => (
            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{customer.sNo}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.customerCompanyName}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.typeOfBusiness}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.primaryFoodProductType}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.facilityType}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.installedSortingCapacity}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{customer.numberOfSortingLines}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyContactPerson}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.designationRole}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`mailto:${customer.emailAddress}`}>{customer.emailAddress}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.phoneWhatsApp}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`https://${customer.linkedInProfile}`} target="_blank" rel="noopener noreferrer">{customer.linkedInProfile}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                <a href={`https://${customer.websiteUrl}`} target="_blank" rel="noopener noreferrer">{customer.websiteUrl}</a>
              </td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.annualProcurementBudget}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.preferredProcurementModel}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.avgProcurementLeadTime}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.replacementCycle}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.levelOfAutomation}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.aiMachineVisionAdoption}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.roboticsAdoption}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.predictiveMaintenance}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.remoteMonitoringCapability}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.plannedCapacityExpansion}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.expectedNewEquipment}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.newFacilityLaunchPlans}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.newFacilityConstruction}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.customerBenchmarking}</td>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.additionalComments}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-black mb-6">Customer Intelligence Database</h2>

      <Preposition
        title="Proposition 1 - Basic"
        isOpen={openPreposition === 1}
        onToggle={() => togglePreposition(1)}
      >
        {renderProposition1Table()}
      </Preposition>

      <Preposition
        title="Proposition 2 - Advanced"
        isOpen={openPreposition === 2}
        onToggle={() => togglePreposition(2)}
      >
        {renderProposition2Table()}
      </Preposition>

      <Preposition
        title="Proposition 3 - Premium"
        isOpen={openPreposition === 3}
        onToggle={() => togglePreposition(3)}
      >
        {renderProposition3Table()}
      </Preposition>
    </div>
  )
}
