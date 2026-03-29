import React from 'react';
import { ConfigSchema, ConfigField } from '../templates/types';

interface DynamicFormProps {
  schema: ConfigSchema;
  config: Record<string, any>;
  onChange: (key: string, value: any) => void;
}

export const DynamicFieldGenerator: React.FC<DynamicFormProps> = ({ schema, config, onChange }) => {
  if (!schema || schema.length === 0) {
    return <p className="text-gray-500 italic">This template works beautifully with default settings.</p>;
  }

  return (
    <div className="space-y-6 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Template Settings</h3>
      {schema.map((field: ConfigField) => {
        const value = config[field.id] !== undefined ? config[field.id] : field.defaultValue;

        return (
          <div key={field.id} className="flex flex-col space-y-2">
            <label htmlFor={field.id} className="text-sm font-medium text-gray-700">
              {field.label}
            </label>
            
            {/* TEXT & TEXTAREA */}
            {(field.type === 'text' || field.type === 'textarea') && (
              field.type === 'textarea' ? (
                <textarea
                  id={field.id}
                  value={value}
                  onChange={(e) => onChange(field.id, e.target.value)}
                  placeholder={field.placeholder}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  rows={4}
                />
              ) : (
                <input
                  id={field.id}
                  type="text"
                  value={value}
                  onChange={(e) => onChange(field.id, e.target.value)}
                  placeholder={field.placeholder}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              )
            )}

            {/* COLOR PICKER */}
            {field.type === 'color' && (
              <div className="flex items-center space-x-3">
                <input
                  id={field.id}
                  type="color"
                  value={value}
                  onChange={(e) => onChange(field.id, e.target.value)}
                  className="h-10 w-10 rounded cursor-pointer border-0 p-0"
                />
                <span className="text-sm text-gray-500 uppercase">{value}</span>
              </div>
            )}

            {/* SLIDER / RANGE */}
            {field.type === 'slider' && (
              <div className="flex items-center space-x-4">
                <input
                  id={field.id}
                  type="range"
                  min={field.min ?? 0}
                  max={field.max ?? 100}
                  value={value}
                  onChange={(e) => onChange(field.id, Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                />
                <span className="text-sm font-mono text-gray-600 min-w-[2rem] text-right">
                  {value}
                </span>
              </div>
            )}

            {/* SWITCH / TOGGLE */}
            {field.type === 'switch' && (
              <button
                type="button"
                onClick={() => onChange(field.id, !value)}
                className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                  value ? 'bg-blue-600' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    value ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            )}

            {/* SELECT DROPDOWN */}
            {field.type === 'select' && field.options && (
              <select
                id={field.id}
                value={value}
                onChange={(e) => onChange(field.id, e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              >
                {field.options.map(opt => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            )}
          </div>
        );
      })}
    </div>
  );
};
