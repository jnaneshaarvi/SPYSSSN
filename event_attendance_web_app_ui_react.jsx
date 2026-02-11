import { useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

export default function SPYSSMassShivanamaskar() {
  const [branches, setBranches] = useState([]);
  const [branchName, setBranchName] = useState("");
  const [men, setMen] = useState(0);
  const [women, setWomen] = useState(0);
  const [editingIndex, setEditingIndex] = useState(null);

  const normalize = (name) => name.trim().toLowerCase();

  const addOrUpdateBranch = () => {
    if (!branchName) return;

    const existsIndex = branches.findIndex(
      (b, i) => normalize(b.name) === normalize(branchName) && i !== editingIndex
    );

    if (existsIndex !== -1) {
      alert("ಈ ಶಾಖೆ ಈಗಾಗಲೇ ಸೇರಿಸಲಾಗಿದೆ. ಪುನರಾವರ್ತನೆ ಅನುಮತಿಯಿಲ್ಲ.");
      return;
    }

    let updated;

    if (editingIndex !== null) {
      updated = [...branches];
      updated[editingIndex] = { name: branchName, men, women, total: men + women };
      setEditingIndex(null);
    } else {
      updated = [...branches, { name: branchName, men, women, total: men + women }];
    }

    // 🔤 Alphabetical Sort by Branch Name (Kannada aware)
    updated.sort((a, b) => a.name.localeCompare(b.name, "kn"));

    setBranches(updated);
    setBranchName("");
    setMen(0);
    setWomen(0);
  };

  const startEdit = (index) => {
    const b = branches[index];
    setBranchName(b.name);
    setMen(b.men);
    setWomen(b.women);
    setEditingIndex(index);
  };

  const deleteBranch = (index) => {
    if (!window.confirm("ಈ ಶಾಖೆಯ ಮಾಹಿತಿಯನ್ನು ಅಳಿಸಲು ಖಚಿತವೇ?")) return;
    const updated = branches.filter((_, i) => i !== index);
    setBranches(updated);

    if (editingIndex === index) {
      setEditingIndex(null);
      setBranchName("");
      setMen(0);
      setWomen(0);
    }
  };

  const totalMen = branches.reduce((a, b) => a + b.men, 0);
  const totalWomen = branches.reduce((a, b) => a + b.women, 0);
  const grandTotal = branches.reduce((a, b) => a + b.total, 0);

  const pieData = [
    { name: "ಅಣ್ಣ", value: totalMen },
    { name: "ಅಕ್ಕ", value: totalWomen },
  ];

  const COLORS = ["#2563eb", "#db2777"];

  const shareOnWhatsApp = () => {
    let message = `🕉️ ಶ್ರೀ ಪತಂಜಲಿ ಯೋಗ ಶಿಕ್ಷಣ ಸಮಿತಿ (ರಿ.) ಕರ್ನಾಟಕ\nನೇತ್ರಾವತಿ ವಲಯ, ಪುತ್ತೂರು ತಾಲೂಕು\nಸಾಮೂಹಿಕ ಶಿವ ನಮಸ್ಕಾರ ಹಾಗೂ ಜಾಗರಣೆ - 2026\nಸ್ಥಳ : ಮಹಾಲಿಂಗೇಶ್ವರ ಸಭಾಭವನ, ಪುತ್ತೂರು\n\n📊 ಒಟ್ಟುಗೂಡಿಸಿದ ವರದಿ\n`;

    branches.forEach((b) => {
      message += `\n• ${b.name} : ಅಣ್ಣ ${b.men} | ಅಕ್ಕ ${b.women} | ಒಟ್ಟು ${b.total}`;
    });

    message += `\n\nಒಟ್ಟು ಅಣ್ಣ: ${totalMen}\nಒಟ್ಟು ಅಕ್ಕ: ${totalWomen}\nಒಟ್ಟು ಸಂಖ್ಯೆ: ${grandTotal}`;

    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-xl p-8 space-y-10">

        {/* Heading */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-extrabold">ಶ್ರೀ ಪತಂಜಲಿ ಯೋಗ ಶಿಕ್ಷಣ ಸಮಿತಿ (ರಿ.) ಕರ್ನಾಟಕ</h1>
          <p className="text-gray-600 font-medium">ನೇತ್ರಾವತಿ ವಲಯ, ಪುತ್ತೂರು ತಾಲೂಕು</p>
          <p className="font-semibold">ಸಾಮೂಹಿಕ ಶಿವ ನಮಸ್ಕಾರ ಹಾಗೂ ಜಾಗರಣೆ – 2026</p>
          <p className="text-sm">ಸ್ಥಳ : ಮಹಾಲಿಂಗೇಶ್ವರ ಸಭಾಭವನ, ಪುತ್ತೂರು</p>
          <h2 className="text-xl font-semibold text-green-700">ಕಾರ್ಯಕ್ರಮದಲ್ಲಿ ಭಾಗವಹಿಸುವ ಯೋಗಬಂಧುಗಳ ವಿವರ</h2>
        </div>

        {/* Add / Edit */}
        <div className="bg-gray-50 rounded-2xl p-6 space-y-4">
          <h3 className="text-lg font-semibold">
            {editingIndex !== null ? "ಶಾಖೆಯ ಮಾಹಿತಿಯನ್ನು ತಿದ್ದುಪಡಿ ಮಾಡಿ" : "ಶಾಖೆವಾರು ಸಂಖ್ಯೆ ಸೇರಿಸಿ"}
          </h3>
          <div className="grid md:grid-cols-5 gap-4">
            <input
              className="border rounded-lg p-2"
              placeholder="ಶಾಖೆ"
              value={branchName}
              onChange={(e) => setBranchName(e.target.value)}
            />
            <input
              type="number"
              className="border rounded-lg p-2"
              placeholder="ಅಣ್ಣ"
              value={men}
              onChange={(e) => setMen(Number(e.target.value))}
            />
            <input
              type="number"
              className="border rounded-lg p-2"
              placeholder="ಅಕ್ಕ"
              value={women}
              onChange={(e) => setWomen(Number(e.target.value))}
            />
            <button
              onClick={addOrUpdateBranch}
              className="bg-green-600 text-white rounded-lg font-semibold"
            >
              {editingIndex !== null ? "ಅಪ್‌ಡೇಟ್" : "+ ಸೇರಿಸಿ"}
            </button>
            {editingIndex !== null && (
              <button
                onClick={() => {
                  setEditingIndex(null);
                  setBranchName("");
                  setMen(0);
                  setWomen(0);
                }}
                className="bg-gray-400 text-white rounded-lg font-semibold"
              >
                ರದ್ದು
              </button>
            )}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border rounded-xl overflow-hidden">
            <thead className="bg-green-600 text-white">
              <tr>
                <th className="p-3 text-left">ಶಾಖೆ</th>
                <th className="p-3 text-center">ಅಣ್ಣ</th>
                <th className="p-3 text-center">ಅಕ್ಕ</th>
                <th className="p-3 text-center">ಒಟ್ಟು</th>
                <th className="p-3 text-center">ಕ್ರಿಯೆ</th>
              </tr>
            </thead>
            <tbody>
              {branches.map((b, i) => (
                <tr key={i} className="border-b">
                  <td className="p-3 font-medium">{b.name}</td>
                  <td className="p-3 text-center">{b.men}</td>
                  <td className="p-3 text-center">{b.women}</td>
                  <td className="p-3 text-center font-semibold">{b.total}</td>
                  <td className="p-3 text-center space-x-3">
                    <button onClick={() => startEdit(i)} className="text-blue-600 underline">ತಿದ್ದು</button>
                    <button onClick={() => deleteBranch(i)} className="text-red-600 underline">ಅಳಿಸಿ</button>
                  </td>
                </tr>
              ))}
              {branches.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-6 text-center text-gray-500">
                    ಯಾವುದೇ ಶಾಖೆಯ ಮಾಹಿತಿ ಸೇರಿಸಲಾಗಿಲ್ಲ
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Consolidated Report */}
        <div className="grid md:grid-cols-2 gap-6 items-center">
          <div className="bg-gray-50 rounded-2xl p-6">
            <h3 className="text-lg font-semibold mb-4 text-center">ಒಟ್ಟುಗೂಡಿಸಿದ ವರದಿ</h3>
            <PieChart width={300} height={300}>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {pieData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </div>

          <div className="bg-green-50 rounded-2xl p-6 space-y-3 text-center">
            <p>ಅಣ್ಣ: <strong>{totalMen}</strong></p>
            <p>ಅಕ್ಕ: <strong>{totalWomen}</strong></p>
            <p>ಒಟ್ಟು: <strong>{grandTotal}</strong></p>
            <button
              onClick={shareOnWhatsApp}
              className="mt-4 w-full bg-green-600 text-white py-3 rounded-xl font-semibold"
            >
              📤 ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ವರದಿ ಹಂಚಿಕೊಳ್ಳಿ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
