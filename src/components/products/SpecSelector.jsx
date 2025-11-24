import React from 'react';
import { Tag, Space } from 'antd';

const SpecSelector = ({ specs, selectedSpecs, onChange }) => {
    if (!specs || specs.length === 0) return null;

    const handleSelect = (specName, option) => {
        onChange({
            ...selectedSpecs,
            [specName]: option,
        });
    };

    return (
        <div style={{ marginTop: 16 }}>
            {specs.map((spec) => (
                <div key={spec.name} style={{ marginBottom: 8 }}>
                    <div style={{ marginBottom: 4, fontWeight: 500 }}>{spec.name}：</div>
                    <Space wrap>
                        {spec.options.map((opt) => {
                            const active = selectedSpecs[spec.name] === opt;
                            return (
                                <Tag
                                    key={opt}
                                    color={active ? 'processing' : undefined}
                                    style={{ cursor: 'pointer' }}
                                    onClick={() => handleSelect(spec.name, opt)}
                                >
                                    {opt}
                                </Tag>
                            );
                        })}
                    </Space>
                </div>
            ))}
        </div>
    );
};

export default SpecSelector;
