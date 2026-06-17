import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { StructuredNote } from '@/hooks/usePortfolioStructuredNotes';

interface AddStructuredNoteDialogProps {
  open: boolean;
  onClose: () => void;
  onAdd: (note: Omit<StructuredNote, 'id'>) => void;
  onUpdate?: (id: string, updates: Partial<StructuredNote>) => void;
  editingNote?: StructuredNote | null;
}

export default function AddStructuredNoteDialog({
  open,
  onClose,
  onAdd,
  onUpdate,
  editingNote,
}: AddStructuredNoteDialogProps) {
  const [formData, setFormData] = useState({
    name: '',
    underlyings: '',
    strikeLevel: '',
    koLevel: '',
    kiLevel: '',
    notional: '',
    issueDate: '',
    maturity: '',
    barrierType: '',
    callFeature: '',
    worstOfPrice: '',
    coupon: '',
    currentValue: '',
    cost: '',
  });

  useEffect(() => {
    if (editingNote) {
      setFormData({
        name: editingNote.name,
        underlyings: editingNote.underlyings.join(', '),
        strikeLevel: editingNote.strikeLevel.toString(),
        koLevel: editingNote.koLevel.toString(),
        kiLevel: editingNote.kiLevel.toString(),
        notional: editingNote.notional.toString(),
        issueDate: editingNote.issueDate,
        maturity: editingNote.maturity,
        barrierType: editingNote.barrierType,
        callFeature: editingNote.callFeature,
        worstOfPrice: editingNote.worstOfPrice.toString(),
        coupon: editingNote.coupon.toString(),
        currentValue: editingNote.currentValue.toString(),
        cost: editingNote.cost.toString(),
      });
    } else {
      setFormData({
        name: '',
        underlyings: '',
        strikeLevel: '',
        koLevel: '',
        kiLevel: '',
        notional: '',
        issueDate: '',
        maturity: '',
        barrierType: '',
        callFeature: '',
        worstOfPrice: '',
        coupon: '',
        currentValue: '',
        cost: '',
      });
    }
  }, [editingNote, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const underlyingsArray = formData.underlyings
      .split(',')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    const distanceToKI = parseFloat(formData.worstOfPrice) - parseFloat(formData.kiLevel);
    const distanceToKO = parseFloat(formData.koLevel) - parseFloat(formData.worstOfPrice);

    const noteData = {
      name: formData.name,
      underlyings: underlyingsArray,
      strikeLevel: parseFloat(formData.strikeLevel),
      koLevel: parseFloat(formData.koLevel),
      kiLevel: parseFloat(formData.kiLevel),
      notional: parseFloat(formData.notional),
      issueDate: formData.issueDate,
      maturity: formData.maturity,
      barrierType: formData.barrierType,
      callFeature: formData.callFeature,
      worstOfPrice: parseFloat(formData.worstOfPrice),
      distanceToKI,
      distanceToKO,
      coupon: parseFloat(formData.coupon),
      currentValue: parseFloat(formData.currentValue),
      cost: parseFloat(formData.cost),
      couponHistory: editingNote?.couponHistory || [],
    };

    if (editingNote && onUpdate) {
      onUpdate(editingNote.id, noteData);
    } else {
      onAdd(noteData);
    }

    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{editingNote ? '編輯結構債' : '新增結構債'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">名稱 *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="例如：高盛 Note"
                required
              />
            </div>
            <div>
              <Label htmlFor="underlyings">掛鉤標的 *</Label>
              <Input
                id="underlyings"
                value={formData.underlyings}
                onChange={(e) => setFormData({ ...formData, underlyings: e.target.value })}
                placeholder="例如：AAPL, MSFT, GOOGL"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label htmlFor="strikeLevel">Strike 水平 (%) *</Label>
              <Input
                id="strikeLevel"
                type="number"
                step="0.01"
                value={formData.strikeLevel}
                onChange={(e) => setFormData({ ...formData, strikeLevel: e.target.value })}
                placeholder="例如：90"
                required
              />
            </div>
            <div>
              <Label htmlFor="koLevel">KO 水平 (%) *</Label>
              <Input
                id="koLevel"
                type="number"
                step="0.01"
                value={formData.koLevel}
                onChange={(e) => setFormData({ ...formData, koLevel: e.target.value })}
                placeholder="例如：105"
                required
              />
            </div>
            <div>
              <Label htmlFor="kiLevel">KI 水平 (%) *</Label>
              <Input
                id="kiLevel"
                type="number"
                step="0.01"
                value={formData.kiLevel}
                onChange={(e) => setFormData({ ...formData, kiLevel: e.target.value })}
                placeholder="例如：65"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="notional">Notional (名目本金) *</Label>
              <Input
                id="notional"
                type="number"
                value={formData.notional}
                onChange={(e) => setFormData({ ...formData, notional: e.target.value })}
                placeholder="例如：100000"
                required
              />
            </div>
            <div>
              <Label htmlFor="coupon">Coupon (票息 %) *</Label>
              <Input
                id="coupon"
                type="number"
                step="0.01"
                value={formData.coupon}
                onChange={(e) => setFormData({ ...formData, coupon: e.target.value })}
                placeholder="例如：12"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="issueDate">發行日 *</Label>
              <Input
                id="issueDate"
                type="date"
                value={formData.issueDate}
                onChange={(e) => setFormData({ ...formData, issueDate: e.target.value })}
                required
              />
            </div>
            <div>
              <Label htmlFor="maturity">到期日 *</Label>
              <Input
                id="maturity"
                type="date"
                value={formData.maturity}
                onChange={(e) => setFormData({ ...formData, maturity: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="barrierType">Barrier Type *</Label>
              <Input
                id="barrierType"
                value={formData.barrierType}
                onChange={(e) => setFormData({ ...formData, barrierType: e.target.value })}
                placeholder="例如：EKI"
                required
              />
            </div>
            <div>
              <Label htmlFor="callFeature">Call 設計 *</Label>
              <Input
                id="callFeature"
                value={formData.callFeature}
                onChange={(e) => setFormData({ ...formData, callFeature: e.target.value })}
                placeholder="例如：自動贖回"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label htmlFor="worstOfPrice">Worst-of 即時價 (%) *</Label>
              <Input
                id="worstOfPrice"
                type="number"
                step="0.01"
                value={formData.worstOfPrice}
                onChange={(e) => setFormData({ ...formData, worstOfPrice: e.target.value })}
                placeholder="例如：95.2"
                required
              />
            </div>
            <div>
              <Label htmlFor="currentValue">現值 *</Label>
              <Input
                id="currentValue"
                type="number"
                value={formData.currentValue}
                onChange={(e) => setFormData({ ...formData, currentValue: e.target.value })}
                placeholder="例如：102500"
                required
              />
            </div>
            <div>
              <Label htmlFor="cost">成本 *</Label>
              <Input
                id="cost"
                type="number"
                value={formData.cost}
                onChange={(e) => setFormData({ ...formData, cost: e.target.value })}
                placeholder="例如：100000"
                required
              />
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={onClose}>
              取消
            </Button>
            <Button type="submit">
              {editingNote ? '更新' : '新增'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
