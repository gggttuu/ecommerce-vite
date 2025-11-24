import React from 'react';
import { Drawer, List, InputNumber, Button, Space, Empty } from 'antd';
import { useSelector, useDispatch } from 'react-redux';
import { toggleCart, changeQuantity, removeFromCart, clearCart } from '../../store/cartSlice';

const CartDrawer = () => {
    const dispatch = useDispatch();
    const { items, visible } = useSelector((state) => state.cart);

    const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <Drawer
            title="购物车"
            placement="right"
            width={320}
            onClose={() => dispatch(toggleCart(false))}
            open={visible}
        >
            {items.length === 0 ? (
                <Empty description="购物车是空的" />
            ) : (
                <>
                    <List
                        dataSource={items}
                        renderItem={(item) => (
                            <List.Item
                                actions={[
                                    <InputNumber
                                        min={1}
                                        value={item.quantity}
                                        size="small"
                                        onChange={(v) =>
                                            dispatch(changeQuantity({ key: item.key, quantity: v }))
                                        }
                                    />,
                                    <Button
                                        type="link"
                                        danger
                                        onClick={() => dispatch(removeFromCart(item.key))}
                                    >
                                        删除
                                    </Button>,
                                ]}
                            >
                                <List.Item.Meta
                                    title={item.name}
                                    description={
                                        <>
                                            <div>¥ {item.price.toFixed(2)}</div>
                                            {item.specsText && (
                                                <div style={{ fontSize: 12, color: '#999' }}>
                                                    规格：{item.specsText}
                                                </div>
                                            )}
                                        </>
                                    }
                                />
                            </List.Item>
                        )}
                    />
                    <div
                        style={{
                            marginTop: 12,
                            borderTop: '1px solid #f0f0f0',
                            paddingTop: 12,
                            textAlign: 'right',
                        }}
                    >
                        <div style={{ marginBottom: 8 }}>合计：¥ {totalPrice.toFixed(2)}</div>
                        <Space>
                            <Button onClick={() => dispatch(clearCart())}>清空</Button>
                            <Button type="primary">去结算（假的）</Button>
                        </Space>
                    </div>
                </>
            )}
        </Drawer>
    );
};

export default CartDrawer;
