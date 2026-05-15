'use client'

import { useState } from 'react'
import { Search, Mail, Phone, MessageSquare, Trash2, Eye, X } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card'
import { Button } from '@/app/components/ui/button'
import { Input } from '@/app/components/ui/input'
import { Badge } from '@/app/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/app/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/app/components/ui/dialog'

interface ContactMessage {
  id: string
  name: string
  email: string
  phone: string
  department: string
  message: string
  status: 'new' | 'read' | 'success'
  createdAt: string
}

const mockContacts: ContactMessage[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com', phone: '+66 123 456 789', department: 'sales', message: 'Interested in condo near BTS Sukhumvit line. Looking for 2-bedroom unit around 5-8 million THB.', status: 'new', createdAt: '2025-01-15' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', phone: '+66 987 654 321', department: 'rental', message: 'Looking for rental property in Thonglor area. Need 1-bedroom condo with pool and gym access.', status: 'read', createdAt: '2025-01-14' },
  { id: '3', name: 'Mike Johnson', email: 'mike@example.com', phone: '+66 555 123 456', department: 'consultancy', message: 'Need investment advice for buying property in Bangkok. What are the best areas for rental yield?', status: 'new', createdAt: '2025-01-13' },
  { id: '4', name: 'Sarah Williams', email: 'sarah@example.com', phone: '+66 222 333 444', department: 'general', message: 'General inquiry about your services. Do you provide property management for foreign investors?', status: 'success', createdAt: '2025-01-12' },
  { id: '5', name: 'David Lee', email: 'david.lee@example.com', phone: '+66 888 777 666', department: 'sales', message: 'Want to buy a condo in Rama 9 area. Budget around 3-4 million THB. Please recommend.', status: 'new', createdAt: '2025-01-11' },
  { id: '6', name: 'Emily Chen', email: 'emily.chen@example.com', phone: '+66 711 222 333', department: 'rental', message: 'Looking for short-term rental in Silom area. Need fully furnished unit for 3 months.', status: 'read', createdAt: '2025-01-10' },
  { id: '7', name: 'James Wilson', email: 'james.w@example.com', phone: '+66 944 555 888', department: 'management', message: 'Interested in property management services for my condo in Asoke area.', status: 'new', createdAt: '2025-01-09' },
  { id: '8', name: 'Lisa Anderson', email: 'lisa.a@example.com', phone: '+66 633 444 999', department: 'sales', message: 'Looking for luxury condo near river. Budget 15-20 million THB. Prefer 3-bedroom unit.', status: 'read', createdAt: '2025-01-08' },
  { id: '9', name: 'Robert Taylor', email: 'robert.t@example.com', phone: '+66 922 111 777', department: 'legal', message: 'Need legal consultation for property purchase in Thailand. Foreign buyer.', status: 'new', createdAt: '2025-01-07' },
  { id: '10', name: 'Maria Garcia', email: 'maria.g@example.com', phone: '+66 855 666 222', department: 'rental', message: 'Looking for rental property near BTS Onnut. Need 2-bedroom with parking.', status: 'success', createdAt: '2025-01-06' },
  { id: '11', name: 'Kevin Brown', email: 'kevin.b@example.com', phone: '+66 977 333 111', department: 'consultancy', message: 'Want to know about condo investment potential in Phrom Phong area.', status: 'read', createdAt: '2025-01-05' },
  { id: '12', name: 'Jennifer White', email: 'jennifer.w@example.com', phone: '+66 822 444 555', department: 'sales', message: 'Interested in new launch projects in 2025. Please send updates.', status: 'new', createdAt: '2025-01-04' },
  { id: '13', name: 'Thomas Harris', email: 'thomas.h@example.com', phone: '+66 911 666 888', department: 'general', message: 'What services do you provide for overseas property investors?', status: 'read', createdAt: '2025-01-03' },
  { id: '14', name: 'Nancy Davis', email: 'nancy.d@example.com', phone: '+66 733 222 444', department: 'rental', message: 'Need rental condo near Siam area. Budget 20,000 THB per month.', status: 'new', createdAt: '2025-01-02' },
  { id: '15', name: 'Chris Martin', email: 'chris.m@example.com', phone: '+66 955 777 333', department: 'management', message: 'Looking for property management company for my rental units.', status: 'success', createdAt: '2025-01-01' },
  { id: '16', name: 'Anna Lee', email: 'anna.lee@example.com', phone: '+66 844 111 999', department: 'sales', message: 'Want to sell my condo in Sukhumvit. How can you help?', status: 'new', createdAt: '2024-12-31' },
  { id: '17', name: 'Peter Green', email: 'peter.g@example.com', phone: '+66 966 555 777', department: 'consultancy', message: 'What is the rental yield for condos in Ekkamai area?', status: 'read', createdAt: '2024-12-30' },
  { id: '18', name: 'Sophia Kim', email: 'sophia.k@example.com', phone: '+66 833 888 222', department: 'rental', message: 'Looking for pet-friendly rental condo near Bang Na area.', status: 'new', createdAt: '2024-12-29' },
  { id: '19', name: 'Mark Thompson', email: 'mark.t@example.com', phone: '+66 922 777 111', department: 'sales', message: 'Interested in townhouse in Ramkhamhaeng area. Budget 4-5 million THB.', status: 'read', createdAt: '2024-12-28' },
  { id: '20', name: 'Rachel Clark', email: 'rachel.c@example.com', phone: '+66 855 444 666', department: 'legal', message: 'Need help with condo transfer process in Thailand.', status: 'success', createdAt: '2024-12-27' },
]

const departmentLabels: Record<string, string> = {
  sales: 'Sales',
  rental: 'Rental',
  consultancy: 'Consultancy',
  management: 'Property Management',
  legal: 'Legal Services',
  general: 'General',
}

export default function ContactPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [contacts, setContacts] = useState<ContactMessage[]>(mockContacts)
  const [selectedContact, setSelectedContact] = useState<ContactMessage | null>(null)
  const [showViewDialog, setShowViewDialog] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [contactToDelete, setContactToDelete] = useState<ContactMessage | null>(null)

  const toggleStatus = (id: string) => {
    setContacts(contacts.map(contact => 
      contact.id === id ? { ...contact, status: contact.status === 'new' ? 'success' : 'new' } : contact
    ))
  }

  const viewContact = (contact: ContactMessage) => {
    setSelectedContact(contact)
    setShowViewDialog(true)
    // Mark as read when viewing
    if (contact.status === 'new') {
      setContacts(contacts.map(c => 
        c.id === contact.id ? { ...c, status: 'read' } : c
      ))
    }
  }

  const markAsSuccess = (id: string) => {
    setContacts(contacts.map(c => 
      c.id === id ? { ...c, status: 'success' } : c
    ))
    setShowViewDialog(false)
  }

  const deleteContact = () => {
    if (contactToDelete) {
      setContacts(contacts.filter(c => c.id !== contactToDelete.id))
      setShowDeleteDialog(false)
      setContactToDelete(null)
    }
  }

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.message.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const newCount = contacts.filter(c => c.status === 'new').length
  const readCount = contacts.filter(c => c.status === 'read').length
  const successCount = contacts.filter(c => c.status === 'success').length

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-sans text-3xl font-bold text-foreground">Contact Messages</h1>
          <p className="mt-1 text-muted-foreground">
            Manage contact form submissions ({newCount} new, {readCount} read, {successCount} success)
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search messages..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <Card className="w-full overflow-hidden">
        <CardContent className="p-0">
          <div className="w-full overflow-x-auto">
            <Table className="w-full">
              <TableHeader>
                <TableRow className="bg-muted/50 hover:bg-muted/50">
                  <TableHead className="font-semibold">Name</TableHead>
                  <TableHead className="font-semibold">Email</TableHead>
                  <TableHead className="font-semibold">Phone</TableHead>
                  <TableHead className="font-semibold">Department</TableHead>
                  <TableHead className="font-semibold">Message</TableHead>
                  <TableHead className="font-semibold">Status</TableHead>
                  <TableHead className="font-semibold">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredContacts.map((contact) => (
                  <TableRow key={contact.id} className="hover:bg-muted/30">
                    <TableCell className="font-medium">{contact.name}</TableCell>
                    <TableCell>
                      <a href={`mailto:${contact.email}`} className="flex items-center gap-2 text-muted-foreground hover:text-primary">
                        <Mail className="h-4 w-4" />
                        {contact.email}
                      </a>
                    </TableCell>
                    <TableCell>
                      <a href={`tel:${contact.phone}`} className="flex items-center gap-2 text-muted-foreground hover:text-primary">
                        <Phone className="h-4 w-4" />
                        {contact.phone}
                      </a>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="capitalize">
                        {departmentLabels[contact.department] || contact.department}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="max-w-xs truncate text-muted-foreground" title={contact.message}>
                        <MessageSquare className="mr-2 inline h-4 w-4" />
                        {contact.message}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        className={`cursor-pointer ${
                          contact.status === 'new' ? 'bg-green-600 text-white' : 
                          contact.status === 'read' ? 'bg-yellow-500 text-white' : 
                          'bg-blue-600 text-white'
                        }`}
                        onClick={() => {
                          if (contact.status === 'new') {
                            setContacts(contacts.map(c => c.id === contact.id ? { ...c, status: 'read' } : c))
                          } else if (contact.status === 'read') {
                            setContacts(contacts.map(c => c.id === contact.id ? { ...c, status: 'new' } : c))
                          }
                        }}
                      >
                        {contact.status === 'new' ? 'New' : contact.status === 'read' ? 'Read' : 'Success'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="ghost" onClick={() => viewContact(contact)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700" onClick={() => { setContactToDelete(contact); setShowDeleteDialog(true) }}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredContacts.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <MessageSquare className="h-10 w-10 text-muted-foreground" />
              <h3 className="mt-4 font-semibold text-lg">No messages found</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Try adjusting your search
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* View Dialog */}
      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Message Details</DialogTitle>
          </DialogHeader>
          {selectedContact && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Name</p>
                  <p className="font-medium">{selectedContact.name}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Department</p>
                  <p className="font-medium">{departmentLabels[selectedContact.department] || selectedContact.department}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Email</p>
                  <a href={`mailto:${selectedContact.email}`} className="font-medium text-primary hover:underline">{selectedContact.email}</a>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Phone</p>
                  <a href={`tel:${selectedContact.phone}`} className="font-medium text-primary hover:underline">{selectedContact.phone}</a>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Message</p>
                <p className="mt-1 rounded bg-muted p-3">{selectedContact.message}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Date</p>
                <p className="font-medium">{selectedContact.createdAt}</p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowViewDialog(false)}>Close</Button>
            {selectedContact?.status !== 'success' && (
              <Button onClick={() => markAsSuccess(selectedContact?.id || '')}>
                Mark as Success
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Message</DialogTitle>
          </DialogHeader>
          <p>Are you sure you want to delete this message from {contactToDelete?.name}?</p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>Cancel</Button>
            <Button variant="destructive" onClick={deleteContact}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}