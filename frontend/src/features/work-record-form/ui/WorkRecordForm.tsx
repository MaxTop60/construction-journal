import React, { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { addRecord } from '@/entities/work-record/model/recordsSlice';
import { fetchWorkTypes } from '@/entities/work-type/model/workTypesSlice';

export const WorkRecordForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items: workTypes } = useAppSelector((state) => state.workTypes);
  
  const [form, setForm] = useState({
    date: '',
    work_type: '',
    quantity: '',
    executor_name: '',
  });

  useEffect(() => {
    dispatch(fetchWorkTypes());
  }, [dispatch]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!form.date || !form.work_type || !form.quantity || !form.executor_name) {
      alert('Заполните все поля');
      return;
    }

    await dispatch(addRecord({
      date: form.date,
      work_type: parseInt(form.work_type),
      quantity: parseFloat(form.quantity),
      executor_name: form.executor_name,
    }));

    setForm({ date: '', work_type: '', quantity: '', executor_name: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-4">Добавить запись</h2>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Дата выполнения
        </label>
        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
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
          className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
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
          placeholder="Например: 24.5"
          value={form.quantity}
          onChange={(e) => setForm({ ...form, quantity: e.target.value })}
          className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          ФИО исполнителя
        </label>
        <input
          type="text"
          placeholder="Иванов Иван Иванович"
          value={form.executor_name}
          onChange={(e) => setForm({ ...form, executor_name: e.target.value })}
          className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Добавить запись
      </button>
    </form>
  );
};