import React, { useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import socketService from '../../services/socket';

// Mock users for demo purposes (In real app, fetch from API)
const MOCK_USERS = [
    { _id: '675e47890f5b9c001e0d37e5', name: 'Alice (Worker)', role: 'worker' },
    { _id: '675e47950f5b9c001e0d37e8', name: 'Bob (Employer)', role: 'employer' },
];

const ChatListScreen = ({ navigation }: any) => {
    const { user } = useSelector((state: RootState) => state.auth);

    useEffect(() => {
        if (user) {
            socketService.connect(user._id);
        }
        return () => {
            // Optional: disconnect on unmount or keep alive
        };
    }, [user]);

    // Filter out self
    const chatUsers = MOCK_USERS.filter(u => u._id !== user?._id);

    const renderItem = ({ item }: any) => (
        <TouchableOpacity
            style={styles.item}
            onPress={() => navigation.navigate('Chat', { receiverId: item._id, receiverName: item.name })}
        >
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.role}>{item.role}</Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Messages</Text>
            <FlatList
                data={chatUsers}
                renderItem={renderItem}
                keyExtractor={item => item._id}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff'
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20
    },
    item: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee'
    },
    name: {
        fontSize: 18,
        fontWeight: '500'
    },
    role: {
        color: 'gray'
    }
});

export default ChatListScreen;
