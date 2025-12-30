import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, TouchableOpacity } from 'react-native';

interface ReviewFormProps {
    onSubmit: (rating: number, comment: string) => void;
    loading: boolean;
}

const ReviewForm = ({ onSubmit, loading }: ReviewFormProps) => {
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Rating:</Text>
            <View style={styles.stars}>
                {[1, 2, 3, 4, 5].map((star) => (
                    <TouchableOpacity key={star} onPress={() => setRating(star)}>
                        <Text style={[styles.star, star <= rating && styles.filledStar]}>★</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Text style={styles.label}>Comment:</Text>
            <TextInput
                style={styles.input}
                value={comment}
                onChangeText={setComment}
                multiline
                numberOfLines={4}
                placeholder="Write your review..."
            />

            <Button
                title={loading ? 'Submitting...' : 'Submit Review'}
                onPress={() => onSubmit(rating, comment)}
                disabled={loading}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: 'white',
        borderRadius: 10,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    stars: {
        flexDirection: 'row',
        marginBottom: 20,
    },
    star: {
        fontSize: 30,
        color: '#ccc',
        marginRight: 10,
    },
    filledStar: {
        color: '#FFD700',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        padding: 10,
        marginBottom: 20,
        textAlignVertical: 'top',
    },
});

export default ReviewForm;
