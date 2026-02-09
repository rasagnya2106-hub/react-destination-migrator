package src.components;

import React from 'react';

interface User {
    name: string;
    email: string;
    profilePicture: string;
}

interface UserInfoScreenProps {
    user: User;
}

const UserInfoScreen: React.FC<UserInfoScreenProps> = ({ user }) => {
    return (
        <div>
            <img src={user.profilePicture} alt={`${user.name}'s profile`} />
            <h1>{user.name}</h1>
            <p>{user.email}</p>
        </div>
    );
};

export default UserInfoScreen;