import React, { useEffect, useState } from 'react';
import { Button, Table, Input, Modal, Pagination, message, Segmented, Spin, Avatar } from 'antd';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { getUsers, removeUser } from '../features/users/usersSlice';
import UserModal from './UserModal';
import UserCard from '../components/UserCard';
import Loader from '../components/Loader';
import { User } from '../api/api';

const UsersListPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { list, loading, totalPages, page } = useAppSelector(state => state.users);

  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'card'>('list');

  useEffect(() => {
    dispatch(getUsers(page));
  }, [dispatch, page]);

  const handleDelete = (id: number) => {
    Modal.confirm({
      title: 'Confirm Delete',
      content: 'Are you sure you want to delete this user?',
      onOk: async () => {
        await dispatch(removeUser(id));
        message.success('User deleted');
      },
    });
  };

  const filteredUsers = list.filter(
    u =>
      u.first_name.toLowerCase().includes(search.toLowerCase()) ||
      u.last_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', gap: 10 }}>
          <Input.Search
            placeholder="Search users..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ width: 250 }}
          />
          <Segmented
            options={['List', 'Card']}
            value={viewMode === 'list' ? 'List' : 'Card'}
            onChange={val => setViewMode(val === 'List' ? 'list' : 'card')}
          />
        </div>

        <Button
          type="primary"
          onClick={() => {
            setIsModalOpen(true);
            setEditingUser(null);
          }}
        >
          Add User
        </Button>
      </div>

      {loading ? (
        <Spin size="large" style={{ display: 'block', margin: '2rem auto' }} />
      ) : viewMode === 'list' ? (
        <Table
          dataSource={filteredUsers}
          rowKey="id"
          pagination={false}
          columns={[
            {
              title: 'Avatar',
              dataIndex: 'avatar',
              render: (avatar: string) => avatar ? <Avatar src={avatar} /> : <Avatar>{'?'}</Avatar>,
            },
            { title: 'ID', dataIndex: 'id' },
            { title: 'Name', render: (u: User) => `${u.first_name} ${u.last_name}` },
            { title: 'Email', dataIndex: 'email' },
            {
              title: 'Actions',
              render: (u: User) => (
                <>
                  <Button type="primary" onClick={() => { setEditingUser(u); setIsModalOpen(true); }}>
                    Edit
                  </Button>
                  <Button type="primary" danger style={{ marginLeft: 8 }} onClick={() => handleDelete(u.id!)}>
                    Delete
                  </Button>
                </>
              ),
            },
          ]}
        />
      ) : (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
          {filteredUsers.map(u => (
            <UserCard
              key={u.id}
              user={u}
              onEdit={() => {
                setEditingUser(u);
                setIsModalOpen(true);
              }}
              onDelete={() => handleDelete(u.id!)}
            />
          ))}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 16 }}>
        <Pagination
          current={page}
          total={list.length * totalPages}
          pageSize={10}
          onChange={p => dispatch(getUsers(p))}
          showSizeChanger={false}
        />
      </div>

      {isModalOpen && (
        <UserModal visible={isModalOpen} onClose={() => setIsModalOpen(false)} editingUser={editingUser} />
      )}
    </div>
  );
};

export default UsersListPage;
