import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import api from '../../services/api';

const PaymentScreen = ({ navigation }: any) => {
    // const { jobId, amount } = route.params; // In real app
    const amount = 100; // Mock amount

    const [cardNumber, setCardNumber] = useState('');
    const [expiry, setExpiry] = useState('');
    const [cvv, setCvv] = useState('');
    const [loading, setLoading] = useState(false);

    const handlePay = async () => {
        if (!cardNumber || !expiry || !cvv) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        setLoading(true);
        try {
            await api.post('/payment/pay', { amount, paymentMethodId: 'mock_pm_123' });
            Alert.alert('Success', `Payment of $${amount} successful!`);
            navigation.goBack();
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Payment failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Secure Payment</Text>
            <Text style={styles.amount}>Total: ${amount}</Text>

            <View style={styles.card}>
                <TextInput
                    style={styles.input}
                    placeholder="Card Number"
                    value={cardNumber}
                    onChangeText={setCardNumber}
                    keyboardType="numeric"
                    maxLength={16}
                />
                <View style={styles.row}>
                    <TextInput
                        style={[styles.input, { flex: 1, marginRight: 10 }]}
                        placeholder="MM/YY"
                        value={expiry}
                        onChangeText={setExpiry}
                        maxLength={5}
                    />
                    <TextInput
                        style={[styles.input, { flex: 1 }]}
                        placeholder="CVV"
                        value={cvv}
                        onChangeText={setCvv}
                        keyboardType="numeric"
                        maxLength={3}
                    />
                </View>
            </View>

            {loading ? (
                <ActivityIndicator size="large" color="#007AFF" />
            ) : (
                <Button title="Pay Now" onPress={handlePay} />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
        backgroundColor: '#f5f5f5'
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 10
    },
    amount: {
        fontSize: 32,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 30,
        color: 'green'
    },
    card: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 10,
        elevation: 3,
        marginBottom: 20
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        padding: 10,
        borderRadius: 5,
        marginBottom: 15,
        fontSize: 16
    },
    row: {
        flexDirection: 'row'
    }
});

export default PaymentScreen;
