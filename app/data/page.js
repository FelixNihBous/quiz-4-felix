"use client"

import React from 'react';
import { Table, Button, Modal } from 'antd';

const dataSource = [
  { key: '1', name: 'Lionel Liauw', class: '11 RPL', score: 95 },
  { key: '2', name: 'Liauw Lionel', class: '11 RPL', score: 88 },
  { key: '3', name: 'Christvin', class: '11 RPL', score: 76 },
  { key: '4', name: 'Stevanus', class: '11 RPL', score: 92 },
  { key: '5', name: 'Felix', class: '11 RPL', score: 85 },
  { key: '6', name: 'Irene', class: '11 RPL', score: 98 },
  { key: '7', name: 'Nando', class: '11 RPL', score: 79 },
  { key: '8', name: 'Pipin', class: '11 RPL', score: 84 },
  { key: '9', name: 'Anen', class: '11 RPL', score: 91 },
  { key: '10', name: 'Hernando', class: '11 RPL', score: 70 },
  { key: '11', name: 'Rico', class: '11 RPL', score: 82 },
  { key: '12', name: 'Saiful', class: '11 RPL', score: 87 },
  { key: '13', name: 'Asep', class: '11 RPL', score: 94 },
  { key: '14', name: 'Ken', class: '11 RPL', score: 73 },
  { key: '15', name: 'Wirya', class: '11 RPL', score: 90 },
];

const SimpleTableQuiz = () => {
  const columns = [
    {
      title: 'Nama Siswa',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Kelas',
      dataIndex: 'class',
      key: 'class',
    },
    {
      title: 'Nilai',
      dataIndex: 'score',
      key: 'score',
      // Jadikan kolom nilai dapat diurutkan
      sorter: (a, b) => a.score - b.score,
    },
    ,
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Button type="primary" onClick={() => alert(`Student Name: ${record.name} and Score: ${record.score}`)}>View</Button>
      ),
    },
  ];

  return (
    <div style={{ padding: '24px', fontFamily: 'Arial, sans-serif' }}>
      <Table
        columns={columns}
        dataSource={dataSource}
        pagination={{
          pageSize: 5, // Atur ukuran paginasi menjadi 5
        }}
      />
    </div>
  );
};

export default SimpleTableQuiz;
