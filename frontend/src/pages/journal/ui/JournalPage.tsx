import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import { fetchRecords } from '@/entities/work-record/model/recordsSlice';
import { type WorkRecord } from '@/entities/work-record/model/recordsSlice';
import { WorkRecordForm } from '@/features/work-record-form/ui/WorkRecordForm';
import { WorkRecordTable } from '@/entities/work-record/ui/WorkRecordTable';
import { EditRecordModal } from '@/features/work-record-form/ui/EditRecordModal';

export const JournalPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items: records, loading } = useAppSelector((state) => state.records);
  const [editingRecord, setEditingRecord] = useState<WorkRecord | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchRecords());
  }, [dispatch]);

  const handleEdit = (record: WorkRecord) => {
    setEditingRecord(record);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingRecord(null);
  };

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
          <WorkRecordTable records={records} onEdit={handleEdit} />
        </div>
      </div>

      <EditRecordModal
        record={editingRecord}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
};