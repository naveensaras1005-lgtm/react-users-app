import React, { useEffect } from 'react';
import { Modal, Form, Input, Button } from 'antd';
import { useAppDispatch } from '../app/hooks';
import { User } from '../api/api';
import { addUser, editUser } from '../features/users/usersSlice';

interface Props {
  visible: boolean;
  onClose: () => void;
  editingUser?: User | null;
}

const UserModal: React.FC<Props> = ({ visible, onClose, editingUser }) => {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();

  // Fill form when editing
  useEffect(() => {
    if (editingUser) {
      form.setFieldsValue(editingUser);
    } else {
      form.resetFields();
    }
  }, [editingUser, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();

      if (editingUser && editingUser.id) {
        // Dispatch edit user
        await dispatch(editUser({ id: editingUser.id, data: values }));
      } else {
        // Dispatch add user
        await dispatch(addUser(values));
      }

      onClose();
      form.resetFields();
    } catch (err) {
      console.log('Validation failed', err);
    }
  };

  return (
    <Modal
      open={visible}
      title={editingUser ? 'Edit User' : 'Add User'}
      onCancel={() => {
        onClose();
        form.resetFields();
      }}
      footer={[
        <Button key="cancel" onClick={() => { onClose(); form.resetFields(); }}>
          Cancel
        </Button>,
        <Button key="submit" type="primary" onClick={handleSubmit}>
          {editingUser ? 'Update' : 'Create'}
        </Button>,
      ]}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="first_name"
          label="First Name"
          rules={[{ required: true, message: 'Please input first name' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="last_name"
          label="Last Name"
          rules={[{ required: true, message: 'Please input last name' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email"
          rules={[{ required: true, type: 'email', message: 'Please input a valid email' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item name="avatar" label="Profile Image URL">
          <Input placeholder="https://example.com/avatar.jpg" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default UserModal;
