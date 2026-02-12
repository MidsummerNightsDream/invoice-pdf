import React from 'react';
import { Page, Text, View, Document, StyleSheet, Font } from '@react-pdf/renderer';
import type { Invoice } from '../../types';

// Register fonts if needed (using default for now)
Font.register({
    family: 'Roboto',
    src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-light-webfont.ttf',
});

const styles = StyleSheet.create({
    page: {
        fontFamily: 'Helvetica',
        fontSize: 11,
        paddingTop: 30,
        paddingLeft: 60,
        paddingRight: 60,
        lineHeight: 1.5,
        flexDirection: 'column',
    },
    logo: {
        width: 74,
        height: 66,
        marginLeft: 'auto',
        marginRight: 'auto',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
        borderBottomWidth: 2,
        borderBottomColor: '#112131',
        borderBottomStyle: 'solid',
        alignItems: 'center',
        height: 60,
    },
    headerTitle: {
        fontSize: 24,
        color: '#112131',
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    invoiceInfo: {
        flexDirection: 'column',
        alignItems: 'flex-end',
    },
    label: {
        fontSize: 10,
        color: '#555',
        marginBottom: 2,
    },
    value: {
        fontSize: 12,
        marginBottom: 5,
        color: '#000',
    },
    billTo: {
        marginTop: 20,
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#ececec',
        borderBottomStyle: 'solid',
    },
    billToTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#112131',
    },
    tableContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginTop: 24,
        borderWidth: 1,
        borderColor: '#ececec',
    },
    tableHeader: {
        flexDirection: 'row',
        borderBottomColor: '#ececec',
        backgroundColor: '#f9fafb',
        borderBottomWidth: 1,
        alignItems: 'center',
        height: 24,
        textAlign: 'center',
        fontWeight: 'bold',
        flexGrow: 1,
    },
    tableRow: {
        flexDirection: 'row',
        borderBottomColor: '#ececec',
        borderBottomWidth: 1,
        alignItems: 'center',
        height: 24,
        fontWeight: 'bold',
    },
    description: {
        width: '60%',
        textAlign: 'left',
        borderRightColor: '#ececec',
        borderRightWidth: 1,
        paddingLeft: 8,
    },
    qty: {
        width: '10%',
        borderRightColor: '#ececec',
        borderRightWidth: 1,
        textAlign: 'right',
        paddingRight: 8,
    },
    rate: {
        width: '15%',
        borderRightColor: '#ececec',
        borderRightWidth: 1,
        textAlign: 'right',
        paddingRight: 8,
    },
    amount: {
        width: '15%',
        textAlign: 'right',
        paddingRight: 8,
    },
    totalContainer: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginTop: 20,
    },
    totalLabel: {
        fontSize: 14,
        fontWeight: 'bold',
        marginRight: 10,
    },
    totalValue: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#112131',
    },
    footer: {
        position: 'absolute',
        bottom: 30,
        left: 0,
        right: 0,
        textAlign: 'center',
        color: 'grey',
        fontSize: 10,
        borderTopWidth: 1,
        borderTopColor: '#ececec',
        paddingTop: 10,
        marginHorizontal: 60,
    },
});

interface InvoiceDocumentProps {
    invoice: Invoice;
}

const InvoiceDocument: React.FC<InvoiceDocumentProps> = ({ invoice }) => {
    const total = invoice.items.reduce((acc, item) => acc + item.quantity * item.unitPrice, 0);

    return (
        <Document>
            <Page size="A4" style={styles.page}>
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>INVOICE</Text>
                    <View style={styles.invoiceInfo}>
                        <Text style={styles.value}>{invoice.invoiceNumber}</Text>
                        <Text style={styles.label}>Date: {invoice.date}</Text>
                        <Text style={styles.label}>Due Date: {invoice.dueDate}</Text>
                    </View>
                </View>

                <View style={styles.billTo}>
                    <Text style={styles.billToTitle}>Bill To:</Text>
                    <Text>{invoice.customerName}</Text>
                    <Text>{invoice.customerEmail}</Text>
                    <Text>{invoice.customerAddress}</Text>
                </View>

                <View style={styles.tableContainer}>
                    <View style={styles.tableHeader}>
                        <Text style={styles.description}>Description</Text>
                        <Text style={styles.qty}>Qty</Text>
                        <Text style={styles.rate}>Rate</Text>
                        <Text style={styles.amount}>Amount</Text>
                    </View>
                    {invoice.items.map((item) => (
                        <View style={styles.tableRow} key={item.id}>
                            <Text style={styles.description}>{item.description}</Text>
                            <Text style={styles.qty}>{item.quantity}</Text>
                            <Text style={styles.rate}>${item.unitPrice.toFixed(2)}</Text>
                            <Text style={styles.amount}>${(item.quantity * item.unitPrice).toFixed(2)}</Text>
                        </View>
                    ))}
                </View>

                <View style={styles.totalContainer}>
                    <Text style={styles.totalLabel}>TOTAL:</Text>
                    <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
                </View>

                {invoice.notes && (
                    <View style={{ marginTop: 20 }}>
                        <Text style={{ fontSize: 12, fontWeight: 'bold' }}>Notes:</Text>
                        <Text style={{ fontSize: 10, marginTop: 5 }}>{invoice.notes}</Text>
                    </View>
                )}

                <Text style={styles.footer}>
                    Check out our services at example.com
                </Text>
            </Page>
        </Document>
    );
};

export default InvoiceDocument;
