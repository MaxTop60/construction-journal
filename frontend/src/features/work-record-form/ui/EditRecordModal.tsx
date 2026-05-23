import React, { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { updateRecord, type WorkRecord } from '@/entities/work-record/model/recordsSlice';
import { fetchWorkTypes } from '@/entities/work-type/model/workTypesSlice';

interface EditRecordModalProps {
  record: WorkRecord | null;
  isOpen: boolean;
  onClose: () => void;
}

export const EditRecordModal: React.FC<EditRecordModalProps> = ({ record, isOpen, onClose }) => {
  const dispatch = useAppDispatch();
  const { items: workTypes } = useAppSelector((state) => state.workTypes);
  
  const [form, setForm] = useState({
    date: '',
    work_type: '',
    quantity: '',
    executor_name: '',
  });

  useEffect(() => {
    if (record) {
      setForm({
        date: record.date,
        work_type: record.work_type.toString(),
        quantity: record.quantity.toString(),
        executor_name: record.executor_name,
      });
    }
  }, [record]);

  useEffect(() => {
    dispatch(fetchWorkTypes());
  }, [dispatch]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!form.date || !form.work_type || !form.quantity || !form.executor_name) {
      alert('Заполните все поля');
      return;
    }

    if (record) {
      await dispatch(updateRecord({
        id: record.id,
        data: {
          date: form.date,
          work_type: parseInt(form.work_type),
          quantity: parseFloat(form.quantity),
          executor_name: form.executor_name,
        },
      }));
      onClose();
    }
  };

  if (!isOpen || !record) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">Редактировать запись</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Дата выполнения
            </label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full p-2 border rounded-lg"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Вид работ
            </label>
            <select
              value={form.work_type}
              onChange={(e) => setForm({ ...form, work_type: e.target.value })}
              className="w-full p-2 border rounded-lg"
              required
            >
              <option value="">Выберите вид работ</option>
              {workTypes.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.name} ({type.unit})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Объём
            </label>
            <input
              type="number"
              step="0.01"
              value={form.quantity}
              onChange={(e) => setForm({ ...form, quantity: e.target.value })}
              className="w-full p-2 border rounded-lg"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              ФИО исполнителя
            </label>
            <input
              type="text"
              value={form.executor_name}
              onChange={(e) => setForm({ ...form, executor_name: e.target.value })}
              className="w-full p-2 border rounded-lg"
              required
            />
          </div>

          <div className="flex gap-2 pt-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >
              Сохранить
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400"
            >
              Отмена
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};