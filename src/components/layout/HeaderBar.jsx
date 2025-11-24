import React from 'react';
import { Layout, Badge, Button } from 'antd';
import { ShoppingCartOutlined } from '@ant-design/icons';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toggleCart } from '../../store/cartSlice';

const { Header } = Layout;

const HeaderBar = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const items = useSelector((state) => state.cart.items);
    const count = items.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <Header
            style={{
                backgroundColor: '#001529',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingInline: 16,
            }}
        >
            <div
                style={{ fontSize: 20, fontWeight: 600, cursor: 'pointer' }}
                onClick={() => navigate('/')}
            >
                电商小商城
            </div>
            <Badge count={count} offset={[-2, 2]}>
                <Button
                    type="text"
                    icon={<ShoppingCartOutlined style={{ fontSize: 20, color: '#fff' }} />}
                    onClick={() => dispatch(toggleCart(true))}
                />
            </Badge>
        </Header>
    );
};

export default HeaderBar;
