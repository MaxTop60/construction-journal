import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { fetchRecords } from '@/entities/work-record/model/recordsSlice';
import { WorkRecordForm } from '@/features/work-record-form/ui/WorkRecordForm';
import { WorkRecordTable } from '@/entities/work-record/ui/WorkRecordTable';

export const JournalPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items: records, loading } = useAppSelector((state) => state.records);

  useEffect(() => {
    dispatch(fetchRecords());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-xl">Загрузка...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Журнал работ на строительном объекте</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <WorkRecordForm />
        </div>
        
        <div className="lg:col-span-2">
          <WorkRecordTable records={records} />
        </div>
      </div>
    </div>
  );
};