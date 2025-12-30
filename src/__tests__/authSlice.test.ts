import authReducer, { logout } from '../store/authSlice';

describe('auth reducer', () => {
    const initialState = {
        user: null,
        token: null,
        isAuthenticated: false,
        loading: false,
        error: null,
    };

    it('should handle initial state', () => {
        expect(authReducer(undefined, { type: 'unknown' })).toEqual(initialState);
    });

    it('should handle logout', () => {
        const loggedInState = {
            user: { _id: '123', name: 'Test', email: 'test@test.com', role: 'worker' } as any,
            token: 'token123',
            isAuthenticated: true,
            loading: false,
            error: null,
        };
        const actual = authReducer(loggedInState, logout());
        expect(actual.isAuthenticated).toEqual(false);
        expect(actual.user).toEqual(null);
    });
});
