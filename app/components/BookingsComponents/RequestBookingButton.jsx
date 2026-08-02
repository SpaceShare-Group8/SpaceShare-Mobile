

import { ArrowRight, Info } from 'lucide-react-native'
import { Pressable, StyleSheet, Text, View } from 'react-native'
const RequestBookingButton = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.topInfo}>
                <Info color='#2862BC' size={14} style={{ marginEnd: 8 }} />
                The host typically responds within 24 hours.
            </Text>
            <Pressable
                style={({ pressed }) => [
                    styles.button,
                    pressed && styles.buttonPressed
                ]}
                onPress={() => console.log('Booking requested')}
            >
                {/* Empty view to mirror the width of the arrow icon and perfectly center the text */}
                <View style={styles.iconPlaceholder} />

                <Text style={styles.buttonText}>Request Booking</Text>

                <ArrowRight size={20} color="#2563eb" />
            </Pressable>

            <Text style={styles.footerText}>
                You&apos;ll be notified once your booking request has been reviewed
            </Text>
        </View>
    )
}
export default RequestBookingButton
const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
        marginTop: 24,
    },
    topInfo: {
        backgroundColor: '#F2F6FE',
        borderWidth: 1,
        borderColor: '#F2F6FE',
        padding: 16
    },

    button: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#2563eb',
        borderRadius: 8,
        paddingVertical: 14,
        paddingHorizontal: 16,
        marginTop: 16,
    },

    buttonPressed: {
        opacity: 0.7,
        backgroundColor: '#f0f6ff', 
    },
    buttonText: {
        color: '#2563eb',
        fontSize: 16,
        fontWeight: '600',
        textAlign: 'center',
    },
    iconPlaceholder: {
        width: 20, 
    },

    footerText: {
        textAlign: 'center',
        color: '#64748b',
        fontSize: 13,
        marginTop: 12,
        lineHeight: 18,
    }
})