import React, { useState } from 'react';
import { Plus, Trash2, Edit3 } from 'lucide-react';
import { GenericErpRecord } from '../../data/mockData';
import { DataTable, ColumnDef } from '../ui/DataTable';
import { Modal } from '../ui/Modal';
import { useToast } from '../../contexts/ToastContext';

interface ErpModuleWorkspaceProps {
  moduleTitle: string;
  description: string;
  initialRecords: GenericErpRecord[];
  categories: string[];
}

export function ErpModuleWorkspace({
  moduleTitle,
  description,
  initialRecords,
  categories,
}: ErpModuleWorkspaceProps) {
  const { showToast } = useToast();
  const [records, setRecords] = useState<GenericErpRecord[]>(initialRecords);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<GenericErpRecord | null>(null);
  const [form, setForm] = useState({
    code: '',
    title: '',
    category: categories[0] || 'General',
    owner: '',
    status: 'ACTIVE',
  });

  const openCreate = () => {
    setEditing(null);
    setForm({
      code: `REC-${Date.now().toString().slice(-4)}`,
      title: '',
      category: categories[0] || 'General',
      owner: '',
      status: 'ACTIVE',
    });
    setModalOpen(true);
  };

  const openEdit = (row: GenericErpRecord) => {
    setEditing(row);
    setForm({
      code: row.code,
      title: row.title,
      category: row.category,
      owner: row.owner,
      status: row.status,
    });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      setRecords((prev) =>
        prev.map((r) => (r.id === editing.id ? { ...r, ...form } : r))
      );
      showToast(`Updated ${form.title}`, 'success');
    } else {
      const newRec: GenericErpRecord = {
        id: `rec-${Date.now()}`,
        ...form,
        date: new Date().toISOString().slice(0, 10),
      };
      setRecords((prev) => [newRec, ...prev]);
      showToast(`Created ${form.title}`, 'success');
    }
    setModalOpen(false);
  };

  const handleDelete = (row: GenericErpRecord) => {
    setRecords((prev) => prev.filter((r) => r.id !== row.id));
    showToast(`Removed ${row.code}`, 'info');
  };

  const columns: ColumnDef<GenericErpRecord>[] = [
    { key: 'code', label: 'Code' },
    { key: 'title', label: 'Title / Record' },
    { key: 'category', label: 'Category' },
    { key: 'owner', label: 'Details / Owner' },
    {
      key: 'status',
      label: 'Status',
      render: (r) => (
        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#218C8D]/15 text-[#218C8D]">
          {r.status}
        </span>
      ),
    },
    { key: 'date', label: 'Updated' },
  ];

  return (
    <div className="bg-white dark:bg-[#173C5A] rounded-2xl p-6 border border-slate-200 dark:border-white/10 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold">{moduleTitle}</h2>
          <p className="text-xs text-slate-500 dark:text-slate-300 mt-0.5">{description}</p>
        </div>
        <button
          onClick={openCreate}
          className="px-4 py-2 rounded-xl bg-[#246B9E] hover:bg-[#173C5A] text-white text-xs font-bold inline-flex items-center gap-1.5 transition"
        >
          <Plus className="w-4 h-4" /> Add New Record
        </button>
      </div>

      <DataTable
        data={records}
        columns={columns}
        filterKey="category"
        filterOptions={categories}
        actions={(row) => (
          <div className="inline-flex items-center gap-2">
            <button
              onClick={() => openEdit(row)}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-[#246B9E]"
              title="Edit"
            >
              <Edit3 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => handleDelete(row)}
              className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/20 text-red-600"
              title="Delete"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      />

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? `Edit ${moduleTitle}` : `Create ${moduleTitle} Record`}
      >
        <form onSubmit={handleSave} className="space-y-3 text-xs">
          <input
            required
            placeholder="Reference Code"
            value={form.code}
            onChange={(e) => setForm({ ...form, code: e.target.value })}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-white/20 bg-transparent"
          />
          <input
            required
            placeholder="Title / Name"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-white/20 bg-transparent"
          />
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-white/20 bg-transparent"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <input
            required
            placeholder="Details / Owner / Amount"
            value={form.owner}
            onChange={(e) => setForm({ ...form, owner: e.target.value })}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-white/20 bg-transparent"
          />
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-white/20 bg-transparent"
          >
            <option value="ACTIVE">ACTIVE</option>
            <option value="VERIFIED">VERIFIED</option>
            <option value="APPROVED">APPROVED</option>
            <option value="PENDING">PENDING</option>
            <option value="PUBLISHED">PUBLISHED</option>
          </select>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded-xl border border-slate-300 text-slate-600 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#173C5A] text-white font-semibold"
            >
              Save Record
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
