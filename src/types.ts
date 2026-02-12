export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  date: string;
  dueDate: string;
  customerName: string;
  customerAddress: string;
  customerEmail: string;
  items: InvoiceItem[];
  notes?: string;
}

export const initialInvoice: Invoice = {
  id: '1',
  invoiceNumber: 'INV-001',
  date: new Date().toISOString().split('T')[0],
  dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  customerName: 'John Doe',
  customerAddress: '123 Main St, Anytown, USA',
  customerEmail: 'john@example.com',
  items: [
    {
      id: '1',
      description: 'Web Design Service',
      quantity: 1,
      unitPrice: 500,
    },
    {
      id: '2',
      description: 'Hosting (1 year)',
      quantity: 1,
      unitPrice: 120,
    },
  ],
  notes: 'Thank you for your business!',
};
