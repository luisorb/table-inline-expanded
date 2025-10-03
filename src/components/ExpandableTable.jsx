import React, { useState } from "react";
import useExpandedStore from "../store/useExpandedStore";
import {
  FaChevronRight,
  FaFilePdf,
  FaFileWord,
  FaFileExcel,
} from "react-icons/fa";

const data = [
  {
    id: 1,
    name: "Documento A",
    type: "PDF",
    author: "Juan Pérez",
    lastModified: "2025-10-02",
    metadata: {
      size: "12MB",
      created: "2025-10-01",
      modified: "2025-10-02",
      description:
        "Informe anual de ventas del ejercicio fiscal 2025 con análisis detallado de rendimiento.",
    },
  },
  {
    id: 2,
    name: "Documento B",
    type: "Word",
    author: "Ana Gómez",
    lastModified: "2025-09-28",
    metadata: null,
  },
  {
    id: 3,
    name: "Documento C",
    type: "Excel",
    author: "Luis Torres",
    lastModified: "2025-09-30",
    metadata: {
      size: "5MB",
      created: "2025-09-30",
      modified: "2025-10-01",
      description:
        "Registro de gastos del tercer trimestre con desglose por departamentos.",
    },
  },
];

const getFileIcon = (type) => {
  switch (type) {
    case "PDF":
      return <FaFilePdf className="text-red-500" />;
    case "Word":
      return <FaFileWord className="text-blue-500" />;
    case "Excel":
      return <FaFileExcel className="text-green-500" />;
    default:
      return <FaFilePdf className="text-gray-400" />;
  }
};

const ExpandableTable = () => {
  const { expandedRows, toggleRow } = useExpandedStore();
  const [errorRows, setErrorRows] = useState({});

  const handleRowClick = (row) => {
    if (row.metadata) {
      toggleRow(row.id);
      if (errorRows[row.id]) {
        setErrorRows((prev) => ({ ...prev, [row.id]: false }));
      }
    } else {
      setErrorRows((prev) => ({ ...prev, [row.id]: true }));
      setTimeout(() => {
        setErrorRows((prev) => ({ ...prev, [row.id]: false }));
      }, 3000);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          {/* Header */}
          <thead className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
            <tr>
              <th className="py-5 px-6 text-left">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  #
                </span>
              </th>
              <th className="py-5 px-6 text-left">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Documento
                </span>
              </th>
              <th className="py-5 px-6 text-left">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Tipo
                </span>
              </th>
              <th className="py-5 px-6 text-left">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Autor
                </span>
              </th>
              <th className="py-5 px-6 text-left">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Última modificación
                </span>
              </th>
            </tr>
          </thead>

          {/* Body */}
          <tbody className="divide-y divide-gray-100">
            {data.map((row, index) => (
              <React.Fragment key={row.id}>
                {/* Main Row */}
                <tr
                  className={`group cursor-pointer transition-all duration-300 ease-in-out ${
                    expandedRows[row.id]
                      ? "bg-blue-50 border-l-4 border-l-blue-500"
                      : "hover:bg-gray-50 border-l-4 border-l-transparent"
                  } ${errorRows[row.id] ? "animate-pulse bg-red-50" : ""}`}
                  onClick={() => handleRowClick(row)}
                >
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      {row.metadata ? (
                        <div
                          className={`transition-all duration-300 ease-in-out ${
                            expandedRows[row.id]
                              ? "rotate-90 text-blue-500"
                              : "rotate-0 text-gray-400"
                          } group-hover:text-blue-500`}
                        >
                          <FaChevronRight className="text-sm" />
                        </div>
                      ) : (
                        <div className="w-3 h-3 flex items-center justify-center">
                          <span className="text-gray-300 text-lg">—</span>
                        </div>
                      )}
                      <span
                        className={`font-medium ${
                          expandedRows[row.id]
                            ? "text-blue-600"
                            : "text-gray-700"
                        }`}
                      >
                        {row.id}
                      </span>
                    </div>
                  </td>

                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      {getFileIcon(row.type)}
                      <span
                        className={`font-semibold ${
                          expandedRows[row.id]
                            ? "text-blue-600"
                            : "text-gray-900"
                        }`}
                      >
                        {row.name}
                      </span>
                    </div>
                  </td>

                  <td className="py-4 px-6">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        row.type === "PDF"
                          ? "bg-red-100 text-red-800"
                          : row.type === "Word"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-green-100 text-green-800"
                      }`}
                    >
                      {row.type}
                    </span>
                  </td>

                  <td className="py-4 px-6">
                    <span className="text-gray-600 font-medium">
                      {row.author}
                    </span>
                  </td>

                  <td className="py-4 px-6">
                    <div className="flex flex-col">
                      <span className="text-gray-600 text-sm">
                        {row.lastModified}
                      </span>
                      <span className="text-gray-400 text-xs">Hace 2 días</span>
                    </div>
                  </td>
                </tr>

                {/* Expanded Content */}
                {row.metadata && (
                  <tr
                    className={`transition-all duration-500 ease-in-out ${
                      expandedRows[row.id]
                        ? "bg-blue-50 opacity-100 max-h-96"
                        : "bg-transparent opacity-0 max-h-0"
                    }`}
                  >
                    <td colSpan={5} className="p-0">
                      <div
                        className={`overflow-hidden transition-all duration-500 ease-in-out ${
                          expandedRows[row.id]
                            ? "max-h-96 opacity-100 py-6 px-6 border-t border-blue-100"
                            : "max-h-0 opacity-0"
                        }`}
                      >
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                          <div className="space-y-2">
                            <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide">
                              Tamaño
                            </label>
                            <p className="text-gray-900 font-semibold">
                              {row.metadata.size}
                            </p>
                          </div>

                          <div className="space-y-2">
                            <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide">
                              Creado
                            </label>
                            <p className="text-gray-900 font-semibold">
                              {row.metadata.created}
                            </p>
                          </div>

                          <div className="space-y-2">
                            <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide">
                              Modificado
                            </label>
                            <p className="text-gray-900 font-semibold">
                              {row.metadata.modified}
                            </p>
                          </div>

                          <div className="md:col-span-2 space-y-2">
                            <label className="block text-xs font-medium text-gray-500 uppercase tracking-wide">
                              Descripción
                            </label>
                            <p className="text-gray-700 leading-relaxed">
                              {row.metadata.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}

                {/* Error Message */}
                {errorRows[row.id] && (
                  <tr className="bg-red-50 animate-in slide-in-from-top duration-300">
                    <td colSpan={5} className="p-0">
                      <div className="py-4 px-6 border-t border-red-200">
                        <div className="flex items-center gap-3 text-red-700">
                          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                          <span className="font-medium">
                            No hay datos disponibles para esta fila
                          </span>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ExpandableTable;
