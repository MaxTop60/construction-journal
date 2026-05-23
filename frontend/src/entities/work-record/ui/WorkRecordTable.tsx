import React, { useState } from 'react';
import { useAppDispatch } from '@/app/store/hooks';
import { deleteRecord } from '../model/recordsSlice';
import type { WorkRecord } from '../model/recordsSlice';

interface WorkRecordTableProps {
  records: WorkRecord[];
  onEdit: (record: WorkRecord) => void;
}

export const WorkRecordTable: React.FC<WorkRecordTableProps> = ({ records, onEdit }) => {
  const dispatch = useAppDispatch();
  const [filterDate, setFilterDate] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const handleDelete = async (id: number) => {
    if (window.confirm('Удалить эту запись?')) {
      await dispatch(deleteRecord(id));
    }
  };

  // Фильтрация по дате
  const filteredRecords = filterDate
    ? records.filter(record => record.date === filterDate)
    : records;

  // Сортировка по дате
  const sortedRecords = [...filteredRecords].sort((a, b) => {
    if (sortOrder === 'asc') {
      return a.date.localeCompare(b.date);
    } else {
      return b.date.localeCompare(a.date);
    }
  });

  const toggleSortOrder = () => {
    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
  };

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="p-4 border-b">
        <div className="flex gap-4 items-center flex-wrap">
          <div className="flex gap-2 items-center">
            <label className="text-sm font-medium">Фильтр по дате:</label>
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="p-2 border rounded"
            />
            {filterDate && (
              <button
                onClick={() => setFilterDate('')}
                className="px-3 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
              >
                Сбросить фильтр
              </button>
            )}
          </div>
          
          <div className="flex gap-2 items-center">
            <button
              onClick={toggleSortOrder}
              className="px-3 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 flex items-center gap-2"
            >
              Сортировка по дате
              {sortOrder === 'desc' ? ' ↓ (новые)' : ' ↑ (старые)'}
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 text-left text-sm font-semibold cursor-pointer hover:bg-gray-100" onClick={toggleSortOrder}>
                Дата {sortOrder === 'desc' ? '↓' : '↑'}
              </th>
              <th className="p-3 text-left text-sm font-semibold">Вид работ</th>
              <th className="p-3 text-left text-sm font-semibold">Объём</th>
              <th className="p-3 text-left text-sm font-semibold">Исполнитель</th>
              <th className="p-3 text-left text-sm font-semibold">Действия</th>
            </tr>
          </thead>
          <tbody>
            {sortedRecords.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-gray-500">
                  Нет записей
                </td>
              </tr>
            ) : (
              sortedRecords.map((record) => (
                <tr key={record.id} className="border-t hover:bg-gray-50">
                  <td className="p-3">{record.date}</td>
                  <td className="p-3">{record.work_type_name}</td>
                  <td className="p-3">
                    {record.quantity} {record.work_type_unit}
                  </td>
                  <td className="p-3">{record.executor_name}</td>
                  <td className="p-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => onEdit(record)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        Редактировать
                      </button>
                      <button
                        onClick={() => handleDelete(record.id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        Удалить
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};