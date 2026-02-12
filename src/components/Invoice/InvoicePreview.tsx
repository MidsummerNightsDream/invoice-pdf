import React from 'react';
import { PDFViewer } from '@react-pdf/renderer';
import InvoiceDocument from './InvoiceDocument';
import type { Invoice } from '../../types';

interface InvoicePreviewProps {
    invoice: Invoice;
}

const InvoicePreview: React.FC<InvoicePreviewProps> = ({ invoice }) => {
    return (
        <div className="w-full h-full bg-gray-100 rounded-lg overflow-hidden shadow-lg">
            <PDFViewer width="100%" height="100%" className="w-full h-full border-none">
                <InvoiceDocument invoice={invoice} />
            </PDFViewer>
        </div>
    );
};

export default InvoicePreview;
