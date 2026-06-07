import { Plus, Search, Eye, Edit2, Trash2 } from "lucide-react";

// Mock Data Kapal (Simulasi respons dari PostgreSQL 18 via FastAPI)
const mockVessels = [
  { id: "VSL-001", name: "MV Nusantara Express", type: "Bulk Carrier", IMO: "9134529", flag: "Indonesia", status: "Active" },
  { id: "VSL-002", name: "MT Samudra Perkasa", type: "Oil Tanker", IMO: "9456123", flag: "Indonesia", status: "In Inspection" },
  { id: "VSL-003", name: "Sinar Jaya 08", type: "Container Ship", IMO: "9283114", flag: "Singapore", status: "Maintenance" },
  { id: "VSL-004", name: "KRI Tanjung Dalpele", type: "Passenger Ship", IMO: "9001254", flag: "Indonesia", status: "Active" },
];

export default function VesselsPage() {
  return (
    <div className="space-y-6">
      {/* Atasan Halaman (Heading & Tombol Tambah) */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Master Data Kapal</h1>
          <p className="text-sm text-slate-500">Kelola informasi spesifikasi, nomor IMO, dan status operasional armada kapal.</p>
        </div>
        <button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-4 py-2.5 rounded-lg shadow-sm transition">
          <Plus size={16} />
          Tambah Kapal Baru
        </button>
      </div>

      {/* Filter / Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center w-full max-w-md">
        <Search className="text-slate-400 mr-2" size={18} />
        <input
          type="text"
          placeholder="Cari nama kapal, IMO, atau tipe..."
          className="w-full text-sm outline-none bg-transparent placeholder-slate-400"
        />
      </div>

      {/* Tabel Data Kapal */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 text-xs font-semibold uppercase tracking-wider">
                <th className="py-4 px-6">ID Kapal</th>
                <th className="py-4 px-6">Nama Kapal</th>
                <th className="py-4 px-6">Nomor IMO</th>
                <th className="py-4 px-6">Tipe Kapal</th>
                <th className="py-4 px-6">Bendera</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {mockVessels.map((vessel) => (
                <tr key={vessel.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-4 px-6 font-mono text-xs font-semibold text-slate-500">{vessel.id}</td>
                  <td className="py-4 px-6 font-medium text-slate-900">{vessel.name}</td>
                  <td className="py-4 px-6 text-slate-600">{vessel.IMO}</td>
                  <td className="py-4 px-6 text-slate-600">{vessel.type}</td>
                  <td className="py-4 px-6 text-slate-600">{vessel.flag}</td>
                  <td className="py-4 px-6">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                        vessel.status === "Active"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : vessel.status === "In Inspection"
                          ? "bg-amber-50 text-amber-700 border border-amber-200"
                          : "bg-rose-50 text-rose-700 border border-rose-200"
                      }`}
                    >
                      {vessel.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-md transition" title="Lihat Detail">
                        <Eye size={16} />
                      </button>
                      <button className="p-1.5 text-slate-500 hover:text-amber-600 hover:bg-slate-100 rounded-md transition" title="Ubah">
                        <Edit2 size={16} />
                      </button>
                      <button className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-slate-100 rounded-md transition" title="Hapus">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}