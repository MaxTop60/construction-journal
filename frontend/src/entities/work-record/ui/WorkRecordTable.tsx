import React, { useState } from 'react';
import { useAppDispatch } from '@/app/store/hooks';
import { deleteRecord, type WorkRecord } from '../model/recordsSlice';

interface WorkRecordTableProps {
  records: WorkRecord[];
  onEdit: (record: WorkRecord) => void;  // Добавляем пропс
}

export const WorkRecordTable: React.FC<WorkRecordTableProps> = ({ records, onEdit }) => {
  const dispatch = useAppDispatch();
  const [filterDate, setFilterDate] = useState('');

  const handleDelete = async (id: number) => {
    if (window.confirm('Удалить эту запись?')) {
      await dispatch(deleteRecord(id));
    }
  };

  const filteredRecords = filterDate
    ? records.filter(record => record.date === filterDate)
    : records;

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="p-4 border-b">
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
              Сбросить
            </button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 text-left text-sm font-semibold">Дата</th>
              <th className="p-3 text-left text-sm font-semibold">Вид работ</th>
              <th className="p-3 text-left text-sm font-semibold">Объём</th>
              <th className="p-3 text-left text-sm font-semibold">Исполнитель</th>
              <th className="p-3 text-left text-sm font-semibold">Действия</th>
            </tr>
          </thead>
          <tbody>
            {filteredRecords.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-gray-500">
                  Нет записей
                </td>
              </tr>
            ) : (
              filteredRecords.map((record) => (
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