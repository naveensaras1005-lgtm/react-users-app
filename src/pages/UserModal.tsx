import React, { useEffect } from 'react';
import { Modal, Form, Input, Button, message } from 'antd';
import { useAppDispatch } from '../app/hooks';
import { addUser, editUser } from '../features/users/usersSlice';
import { User } from '../api/api';

interface Props {
  visible: boolean;
  onClose: () => void;
  editingUser: User | null;
}

const UserModal: React.FC<Props> = ({ visible, onClose, editingUser }) => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (editingUser) {
      form.setFieldsValue({
        first_name: editingUser.first_name,
        last_name: editingUser.last_name,
        email: editingUser.email,
        avatar: editingUser.avatar || '',
      });
    } else {
      form.resetFields();
    }
  }, [editingUser, form]);

  const handleFinish = async (values: any) => {
    try {
      if (editingUser) {
        await dispatch(editUser({ id: editingUser.id!, ...values }));
        message.success('User updated');
      } else {
        await dispatch(addUser(values));
        message.success('User created');
      }
      onClose();
    } catch (err) {
      message.error('Operation failed');
    }
  };

  return (
    <Modal
      title={editingUser ? 'Edit User' : 'Add User'}
      visible={visible}
      onCancel={onClose}
      footer={null}
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <Form.Item
          name="first_name"
          label="First Name"
          rules={[{ required: true, message: 'First name is required' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="last_name"
          label="Last Name"
          rules={[{ required: true, message: 'Last name is required' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email"
          rules={[{ required: true, message: 'Email is required' }, { type: 'email', message: 'Invalid email' }]}
        >
          <Input />
        </Form.Item>

        {/* New Profile Image URL field */}
        <Form.Item
          name="avatar"
          label="Profile Image URL"
          rules={[{ required: false }]}
        >
          <Input placeholder="https://example.com/avatar.jpg" />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            {editingUser ? 'Update User' : 'Create User'}
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default UserModal;
