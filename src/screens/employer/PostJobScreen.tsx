import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { createJob } from '../../store/jobSlice';
import { AppDispatch, RootState } from '../../store/store';

const PostJobScreen = ({ navigation }: any) => {
    const dispatch = useDispatch<AppDispatch>();
    const { loading } = useSelector((state: RootState) => state.jobs);

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('');
    const [amount, setAmount] = useState('');
    const [period] = useState('fixed');
    const [address, setAddress] = useState('');
    // Simple lat/lng mocking for now
    const [lat, setLat] = useState('0');
    const [lng, setLng] = useState('0');

    const handlePostJob = async () => {
        if (!title || !description || !category || !amount || !address) {
            Alert.alert('Error', 'Please fill in all required fields');
            return;
        }

        const jobData = {
            title,
            description,
            category,
            payRate: {
                amount: Number(amount),
                period,
            },
            location: {
                type: 'Point',
                coordinates: [Number(lng), Number(lat)],
                address,
            },
        };

        const resultAction = await dispatch(createJob(jobData));
        if (createJob.fulfilled.match(resultAction)) {
            Alert.alert('Success', 'Job Posted Successfully');
            navigation.goBack();
        } else {
            Alert.alert('Error', resultAction.payload as string);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.header}>Post a New Job</Text>

            <Text style={styles.label}>Job Title *</Text>
            <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="e.g. Delivery Driver" />

            <Text style={styles.label}>Description *</Text>
            <TextInput
                style={[styles.input, styles.textArea]}
                value={description}
                onChangeText={setDescription}
                placeholder="Job details..."
                multiline
            />

            <Text style={styles.label}>Category *</Text>
            <TextInput style={styles.input} value={category} onChangeText={setCategory} placeholder="e.g. Delivery, Cleaning" />

            <Text style={styles.label}>Pay Amount ($) *</Text>
            <TextInput
                style={styles.input}
                value={amount}
                onChangeText={setAmount}
                placeholder="100"
                keyboardType="numeric"
            />

            <Text style={styles.label}>Location Address *</Text>
            <TextInput style={styles.input} value={address} onChangeText={setAddress} placeholder="123 Main St" />

            <View style={styles.row}>
                <View style={{ flex: 1, marginRight: 10 }}>
                    <Text style={styles.label}>Lat (Mock)</Text>
                    <TextInput style={styles.input} value={lat} onChangeText={setLat} keyboardType="numeric" />
                </View>
                <View style={{ flex: 1 }}>
                    <Text style={styles.label}>Lng (Mock)</Text>
                    <TextInput style={styles.input} value={lng} onChangeText={setLng} keyboardType="numeric" />
                </View>
            </View>

            {loading ? (
                <ActivityIndicator size="large" color="#0000ff" />
            ) : (
                <Button title="Post Job" onPress={handlePostJob} />
            )}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    label: {
        fontWeight: '600',
        marginBottom: 5,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        borderRadius: 5,
        marginBottom: 15,
        backgroundColor: '#fff',
    },
    textArea: {
        height: 100,
        textAlignVertical: 'top',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    }
});

export default PostJobScreen;
