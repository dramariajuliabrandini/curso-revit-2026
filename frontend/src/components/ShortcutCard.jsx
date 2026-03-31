import React from 'react';
import { Card, CardContent } from './ui/card';

const ShortcutBadge = ({ shortcut, description, bilingual }) => {
  return (
    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
      <div className="flex-1">
        {bilingual ? (
          <div>
            <span className="font-semibold text-slate-800">{bilingual.pt}</span>
            <span className="text-slate-500 mx-2">/</span>
            <span className="font-semibold text-slate-600 italic">{bilingual.en}</span>
          </div>
        ) : (
          <span className="text-slate-700">{description}</span>
        )}
      </div>
      <code className="px-3 py-1 bg-revit-blue text-white rounded font-bold text-sm ml-4">
        {shortcut}
      </code>
    </div>
  );
};

const ShortcutCard = ({ title, shortcuts, icon }) => {
  return (
    <Card className="border-0 shadow-lg">
      <CardContent className="p-6">
        <div className="flex items-center gap-3 mb-4">
          {icon && <div className="text-3xl">{icon}</div>}
          <h3 className="text-xl font-bold text-slate-800">{title}</h3>
        </div>
        <div className="space-y-2">
          {shortcuts.map((item, index) => (
            <ShortcutBadge key={index} {...item} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export { ShortcutBadge, ShortcutCard };
