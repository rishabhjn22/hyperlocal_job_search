import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, TextInput } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchJobs } from '../../store/jobSlice';
import { AppDispatch, RootState } from '../../store/store';
import JobCard from '../../components/JobCard';

const JobFeedScreen = ({ navigation }: any) => {
    const dispatch = useDispatch<AppDispatch>();
    const { jobs, loading, error } = useSelector((state: RootState) => state.jobs);
    const [search, setSearch] = useState('');

    useEffect(() => {
        dispatch(fetchJobs({}));
    }, [dispatch]);

    const handleRefresh = () => {
        dispatch(fetchJobs({ search }));
    };

    const renderItem = ({ item }: any) => (
        <JobCard
            job={item}
            onPress={() => {
                navigation.navigate('Chat', {
                    receiverId: item.employer._id,
                    receiverName: item.employer.name || item.employer.companyName
                });
            }}
        />
    );

    return (
        <View style={styles.container}>
            <View style={styles.searchContainer}>
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search jobs..."
                    value={search}
                    onChangeText={setSearch}
                    onSubmitEditing={handleRefresh}
                />
            </View>

            {loading && jobs.length === 0 ? (
                <ActivityIndicator size="large" style={styles.center} />
            ) : error ? (
                <Text style={styles.error}>{error}</Text>
            ) : (
                <FlatList
                    data={jobs}
                    renderItem={renderItem}
                    keyExtractor={(item) => item._id}
                    contentContainerStyle={styles.list}
                    refreshing={loading}
                    onRefresh={handleRefresh}
                    ListEmptyComponent={<Text style={styles.center}>No jobs found</Text>}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    searchContainer: {
        padding: 10,
        backgroundColor: 'white',
        elevation: 2
    },
    searchInput: {
        backgroundColor: '#f0f0f0',
        padding: 10,
        borderRadius: 8
    },
    list: {
        padding: 15,
    },
    center: {
        textAlign: 'center',
        marginTop: 20,
        fontSize: 16,
        color: '#666',
    },
    error: {
        textAlign: 'center',
        marginTop: 20,
        color: 'red',
    },
});

export default JobFeedScreen;
