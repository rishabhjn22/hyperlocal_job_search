import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { View, Text, Button } from 'react-native';

import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import ProfileScreen from '../screens/ProfileScreen';
import JobFeedScreen from '../screens/worker/JobFeedScreen';
import PostJobScreen from '../screens/employer/PostJobScreen';
import ChatListScreen from '../screens/chat/ChatListScreen';
import ChatScreen from '../screens/chat/ChatScreen';
import PaymentScreen from '../screens/payment/PaymentScreen';
import ReviewScreen from '../screens/ReviewScreen';

const EmployerDashboard = ({ navigation }: any) => (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ fontSize: 24, marginBottom: 20 }}>Employer Dashboard</Text>
        <Button title="Post a New Job" onPress={() => navigation.navigate('PostJob')} />
        <View style={{ marginTop: 20 }}>
            <Button title="My Profile" onPress={() => navigation.navigate('Profile')} />
        </View>
        <View style={{ marginTop: 20 }}>
            <Button title="Messages" onPress={() => navigation.navigate('ChatList')} />
        </View>
        <View style={{ marginTop: 20 }}>
            <Button title="Mock Payment" onPress={() => navigation.navigate('Payment')} />
        </View>
        <View style={{ marginTop: 20 }}>
            <Button title="Write Review" onPress={() => navigation.navigate('Review')} />
        </View>
    </View>
);

const WorkerDashboard = ({ navigation }: any) => (
    <View style={{ flex: 1 }}>
        <JobFeedScreen />
        <View style={{ padding: 10, backgroundColor: 'white', flexDirection: 'row', justifyContent: 'space-around' }}>
            <Button title="Messages" onPress={() => navigation.navigate('ChatList')} />
            <Button title="Profile" onPress={() => navigation.navigate('Profile')} />
        </View>
    </View>
);


const Stack = createNativeStackNavigator();

const AppNavigator = () => {
    const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);

    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                {isAuthenticated ? (
                    // Main Stack
                    <>
                        {user?.role === 'employer' ? (
                            <>
                                <Stack.Screen name="EmployerHome" component={EmployerDashboard} />
                                <Stack.Screen name="PostJob" component={PostJobScreen} />
                            </>
                        ) : (
                            <>
                                <Stack.Screen name="WorkerHome" component={WorkerDashboard} />
                            </>
                        )}
                        <Stack.Screen name="Profile" component={ProfileScreen} />
                        <Stack.Screen name="ChatList" component={ChatListScreen} />
                        <Stack.Screen name="Chat" component={ChatScreen} />
                        <Stack.Screen name="Payment" component={PaymentScreen} />
                        <Stack.Screen name="Review" component={ReviewScreen} />
                    </>
                ) : (
                    // Auth Stack
                    <>
                        <Stack.Screen name="Login" component={LoginScreen} />
                        <Stack.Screen name="Register" component={RegisterScreen} />
                    </>
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
