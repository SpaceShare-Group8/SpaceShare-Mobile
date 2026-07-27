

import { CalendarDays, Clock, Computer, Tag, Wallet, } from 'lucide-react-native'
import { useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'
const BookingSummaryCard = () => {
    const bookingsSummary = [
        { icon: Computer, title: 'Workspace', value: 'Hub One Workspace' },
        { icon: CalendarDays, title: 'Date', value: 'Friday, 3rd July 2026' },
        { icon: Clock, title: 'Time', value: '08:00-09:00' },
        { icon: Clock, title: 'Duration', value: '1 Hour' },
        { icon: Tag, title: 'Rate', value: '₦15,000 / hour' },
        { icon: Wallet, title: 'Total', value: '₦15,000' },
    ]

    const [lastItem] = useState(bookingsSummary.length - 1)

    return (
        <View style={styles.container} >
            <Text style={styles.headerText}>Booking Summary</Text>

            <View style={styles.card} >
                {bookingsSummary.map(({ icon: Icon, title, value }, index) => (

                    <View style={[
                        styles.cardContent,
                        index !== lastItem && styles.rowDivider
                    ]}
                        key={title}
                    >
                        <View style={styles.cardList}>
                            <Icon size={16} color="#000" />
                            <Text style={styles.titleText}>{title}</Text>
                        </View>
                        <Text style={[
                            styles.valueText,
                            title === 'Total' && styles.boldValue
                        ]}
                        >
                            {value}
                        </Text>
                    </View>
                ))}
            </View>
        </View>
    )
}
export default BookingSummaryCard
const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
        marginTop: 24,
    },

    headerText: {
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 8,
        color: '#374151'
    },
    card: {
        backgroundColor: "#fff",
        borderWidth: 1,
        borderColor: '#e9edf4',
        borderRadius: 8,
        paddingHorizontal: 16,
    },

    cardContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 14,
    },

    rowDivider: {
        borderBottomWidth: 1,
        borderBottomColor: '#D9D9D9',
    },
    cardList: {
        flexDirection: 'row',
        gap: 12,
        alignItems: 'center',
    },

    titleText: {
        fontSize: 12,
        color: '#000',
    },
    valueText: {
        fontSize: 12,
        color: '#000',
    },
    boldValue: {
        fontWeight: 'bold',
        fontSize: 14 
    }
})