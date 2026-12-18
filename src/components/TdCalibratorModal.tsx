import React, { useState } from 'react';
import { Ruler, Download, Check, PlusCircle } from 'lucide-react';
import { Button, Dialog, DialogSection, SliderRow, FOCUS_RING } from './ui';
import { useTailWagStore } from '../store/useTailWagStore';
import { generateTdCalibrationWedgeStl } from '../engine/cadMeshBuilder';
import { FilamentSpool } from '../data/filamentCatalog';

interface TdCalibratorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TdCalibratorModal: React.FC<TdCalibratorModalProps> = ({ isOpen, onClose }) => {
  const { addCustomSpoolToCatalog } = useTailWagStore();

  const [brand, setBrand] = useState('Bambu Lab');
  const [name, setName] = useState('Custom Calibrated PLA');
  const [hex, setHex] = useState('#FF6A13');
  const [stepThicknessMm, setStepThicknessMm] = useState(0.16);
  const [opaqueStepNumber, setOpaqueStepNumber] = useState(14);
  const [savedToast, setSavedToast] = useState(false);

  if (!isOpen) return null;

  // Measured TD = thickness where backing black step pattern disappears * optical calibration factor (2.0)
  const calculatedTd = Number((opaqueStepNumber * stepThicknessMm * 2.0).toFixed(1));

  const handleDownloadCalibrationStl = () => {
    const buffer = generateTdCalibrationWedgeStl(16, stepThicknessMm);
    const blob = new Blob([buffer], { type: 'application/octet-stream' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `TailWag_TD_Calibration_StepWedge_${stepThicknessMm}mm_rev1.stl`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveCalibratedSpool = () => {
    const newSpool: FilamentSpool = {
      id: `custom-${Date.now()}`,
      brand,
      name,
      material: 'PLA',
      hex,
      td: calculatedTd,
      tdSource: 'measured',
      owned: true,
    };
    addCustomSpoolToCatalog(newSpool);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  const fieldCls = `h-8 w-full px-2.5 rounded-control bg-tw-ground border border-tw-line text-body text-tw-ink ${FOCUS_RING}`;

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      size="md"
      icon={<Ruler className="w-5 h-5" />}
      title="TD calibrator"
      subtitle="Measure how see-through a filament is, and add it to your spools."
    >
      <div className="flex flex-col gap-4">
        <DialogSection title="Measure a filament's TD">
          <p className="m-0 text-small text-tw-ink-2">
            Print the 16-step wedge on top of a black line. Find the first step where the black line has disappeared completely and set it below.
          </p>
          <Button icon={<Download className="w-4 h-4" aria-hidden="true" />} onClick={handleDownloadCalibrationStl}>
            Download the step wedge (.stl)
          </Button>
          <div className="grid grid-cols-2 gap-2">
            <label className="flex flex-col gap-1 text-small text-tw-ink-2">
              Brand
              <input value={brand} onChange={(e) => setBrand(e.target.value)} className={fieldCls} />
            </label>
            <label className="flex flex-col gap-1 text-small text-tw-ink-2">
              Name
              <input value={name} onChange={(e) => setName(e.target.value)} className={fieldCls} />
            </label>
          </div>
          <div className="flex items-end gap-3">
            <label className="flex flex-col gap-1 text-small text-tw-ink-2">
              Colour
              <input type="color" value={hex} onChange={(e) => setHex(e.target.value)} className={`w-12 h-8 rounded-control bg-transparent cursor-pointer ${FOCUS_RING}`} />
            </label>
            <div className="flex-1">
              <SliderRow
                label="Line disappears at step"
                valueText={`${opaqueStepNumber} (${(opaqueStepNumber * stepThicknessMm).toFixed(2)} mm)`}
                min={1}
                max={25}
                value={opaqueStepNumber}
                onChange={(e) => setOpaqueStepNumber(parseInt(e.target.value, 10))}
              />
            </div>
          </div>
          <div className="flex items-center justify-between px-3 py-2 rounded-control bg-tw-ground/60 border border-tw-line">
            <span className="text-small text-tw-ink-2">Measured TD</span>
            <span className="font-mono text-title text-tw-ink">{calculatedTd} mm</span>
          </div>
          <Button variant="primary" icon={savedToast ? <Check className="w-4 h-4" aria-hidden="true" /> : <PlusCircle className="w-4 h-4" aria-hidden="true" />} onClick={handleSaveCalibratedSpool}>
            {savedToast ? 'Added to my spools' : 'Add to my spools'}
          </Button>
        </DialogSection>

      </div>
    </Dialog>
  );
};
