import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import socketService from '../../services/socket';
import api from '../../services/api';

const ChatScreen = ({ route }: any) => {
    const { receiverId, receiverName } = route.params;
    const { user } = useSelector((state: RootState) => state.auth);
    const [messages, setMessages] = useState<any[]>([]);
    const [inputText, setInputText] = useState('');

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const res = await api.get(`/chat/history/${receiverId}`);
                setMessages(res.data);
            } catch (err) {
                console.error(err);
            }
        };

        fetchHistory();

        socketService.onNewMessage((data: any) => {
            // Only add if it's from current chat partner
            if (data.senderId === receiverId) {
                setMessages(prev => [...prev, {
                    _id: Date.now().toString(),
                    sender: receiverId,
                    content: data.content,
                    createdAt: new Date().toISOString()
                }]);
            }
        });

        return () => {
            socketService.offNewMessage();
        };
    }, [receiverId]);

    const sendMessage = () => {
        if (!inputText.trim() || !user) return;

        socketService.sendMessage(user._id, receiverId, inputText);

        // Optimistic update
        setMessages(prev => [...prev, {
            _id: Date.now().toString(),
            sender: user._id,
            content: inputText,
            createdAt: new Date().toISOString()
        }]);

        setInputText('');
    };

    const renderItem = ({ item }: any) => {
        const isMe = item.sender === user?._id;
        return (
            <View style={[styles.bubble, isMe ? styles.myBubble : styles.theirBubble]}>
                <Text style={isMe ? styles.myText : styles.theirText}>{item.content}</Text>
            </View>
        );
    };

    return (
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
            <Text style={styles.header}>Chat with {receiverName}</Text>
            <FlatList
                data={messages}
                renderItem={renderItem}
                keyExtractor={(item) => item._id}
                contentContainerStyle={styles.list}
            />
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    value={inputText}
                    onChangeText={setInputText}
                    placeholder="Type a message..."
                />
                <Button title="Send" onPress={sendMessage} />
            </View>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5'
    },
    header: {
        padding: 15,
        fontSize: 18,
        fontWeight: 'bold',
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderColor: '#ddd'
    },
    list: {
        padding: 15
    },
    bubble: {
        maxWidth: '80%',
        padding: 10,
        borderRadius: 10,
        marginBottom: 10
    },
    myBubble: {
        alignSelf: 'flex-end',
        backgroundColor: '#007AFF'
    },
    theirBubble: {
        alignSelf: 'flex-start',
        backgroundColor: '#E5E5EA'
    },
    myText: {
        color: 'white'
    },
    theirText: {
        color: 'black'
    },
    inputContainer: {
        flexDirection: 'row',
        padding: 10,
        backgroundColor: 'white',
        alignItems: 'center'
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 20,
        paddingHorizontal: 15,
        paddingVertical: 8,
        marginRight: 10,
        backgroundColor: '#f9f9f9'
    }
});

export default ChatScreen;
