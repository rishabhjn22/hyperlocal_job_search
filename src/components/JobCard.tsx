import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface JobCardProps {
    job: any;
    onPress: () => void;
}

const JobCard = ({ job, onPress }: JobCardProps) => {
    return (
        <TouchableOpacity style={styles.card} onPress={onPress}>
            <View style={styles.header}>
                <Text style={styles.title}>{job.title}</Text>
                <Text style={styles.price}>
                    ${job.payRate.amount}/{job.payRate.period}
                </Text>
            </View>

            <Text style={styles.company}>{job.employer?.companyName || job.employer?.name}</Text>

            <View style={styles.tagContainer}>
                <Text style={styles.tag}>{job.category}</Text>
                <Text style={styles.tag}>{job.location?.address || 'Remote'}</Text>
            </View>

            <Text numberOfLines={2} style={styles.description}>
                {job.description}
            </Text>

            <View style={{ marginTop: 10, padding: 8, backgroundColor: '#007AFF', borderRadius: 5, alignItems: 'center' }}>
                <Text style={{ color: 'white', fontWeight: 'bold' }}>Contact Employer</Text>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 10,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 5,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        flex: 1,
    },
    price: {
        fontSize: 16,
        fontWeight: '600',
        color: 'green',
    },
    company: {
        fontSize: 14,
        color: '#666',
        marginBottom: 10,
    },
    tagContainer: {
        flexDirection: 'row',
        marginBottom: 10,
    },
    tag: {
        backgroundColor: '#f0f0f0',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
        marginRight: 8,
        fontSize: 12,
        color: '#333',
    },
    description: {
        fontSize: 14,
        color: '#444',
    },
});

export default JobCard;
