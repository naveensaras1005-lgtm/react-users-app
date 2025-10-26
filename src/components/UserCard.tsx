import React from 'react';
import { Card, Button } from 'antd';
import { User } from '../api/api';

interface Props {
  user: User;
  onEdit: (user: User) => void;
  onDelete: (id: number) => void;
}

const UserCard: React.FC<Props> = ({ user, onEdit, onDelete }) => {
  return (
    <Card
      title={`${user.first_name} ${user.last_name}`}
      style={{ width: 220 }}
      cover={user.avatar ? <img alt="avatar" src={user.avatar} style={{ height: 200, objectFit: 'cover' }} /> : null}
      actions={[
        <Button type="primary" onClick={() => onEdit(user)}>Edit</Button>,
        <Button type="primary" danger onClick={() => onDelete(user.id!)}>Delete</Button>
      ]}
    >
      <p>Email: {user.email}</p>
    </Card>
  );
};

export default UserCard;
