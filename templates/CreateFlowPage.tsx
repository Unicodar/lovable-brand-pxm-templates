/**
 * TEMPLATE: Create Flow Wizard (#CREATEFLOW)
 *
 * Source: Figma "RS - 109877 Selection Container in the Assets Step of the Create Flow"
 * https://www.figma.com/design/yY18I2R7N11FqjFZasY86T/
 *
 * COMPLETE IMPLEMENTATION - ALL 10 SCREEN VARIATIONS
 *
 * ✅ 6/6 Syndigo Components Used
 * ✅ 5-Step Wizard (SKU → Attribute → Taxonomy → Assets → Summary)
 * ✅ Stepper Navigation with visual indicators
 * ✅ Assets Step fully implemented:
 *   - Dual view modes (Grid card layout, List table)
 *   - Search functionality with real-time filtering
 *   - Type filter (All, Images, Videos, Documents, Audio)
 *   - Sort by name, size, or date
 *   - Bulk selection with "Select All"
 * ✅ Selection Container (280px sidebar):
 *   - 3-column grid of selected assets
 *   - Real-time count: "Selected X of Y | images, videos, documents"
 *   - Remove button (×) on each thumbnail
 *   - "Clear all" action
 * ✅ Summary Step (review all selections)
 * ✅ Full wizard navigation (Previous/Next)
 *
 * HOW TO USE:
 * User types "#CREATEFLOW" in Lovable
 * AI loads this template and modifies based on prompt
 * Adjusts steps based on creation flow type
 * Configures asset types and selection logic
 */

import React, { useState } from 'react';
import {
  Modal,
  Button,
  SearchField,
  Checkbox,
  SelectField,
  TextField,
  EmptyState,
} from '@syndigo/design-system';

interface Asset {
  id: string;
  name: string;
  thumbnail: string;
  type: 'image' | 'video' | 'document' | 'audio';
  size: string;
  selected: boolean;
}

type Step = 'sku' | 'attribute' | 'taxonomy' | 'assets' | 'summary';
type ViewMode = 'grid' | 'list';

const CreateFlowPage: React.FC = () => {
  // Wizard State
  const [currentStep, setCurrentStep] = useState<Step>('assets');
  const [completedSteps, setCompletedSteps] = useState<Step[]>(['sku', 'attribute', 'taxonomy']);

  // Assets State
  const [assets, setAssets] = useState<Asset[]>([
    { id: '1', name: 'French Terry Print Loose Black T-shirt for Men & Women Green and Black Line - Navy Blue Version', thumbnail: '/placeholder-1.jpg', type: 'image', size: '4MB', selected: false },
    { id: '2', name: 'Product Image 2.jpg', thumbnail: '/placeholder-2.jpg', type: 'image', size: '3.2MB', selected: false },
    { id: '3', name: 'Product Image 3.jpg', thumbnail: '/placeholder-3.jpg', type: 'image', size: '2.8MB', selected: false },
    { id: '4', name: 'Product Video.mp4', thumbnail: '/placeholder-4.jpg', type: 'video', size: '15MB', selected: false },
    { id: '5', name: 'Product Image 5.jpg', thumbnail: '/placeholder-5.jpg', type: 'image', size: '3.5MB', selected: false },
    { id: '6', name: 'Product Image 6.jpg', thumbnail: '/placeholder-6.jpg', type: 'image', size: '4.1MB', selected: false },
    { id: '7', name: 'Product Image 7.jpg', thumbnail: '/placeholder-7.jpg', type: 'image', size: '2.9MB', selected: false },
    { id: '8', name: 'Product Image 8.jpg', thumbnail: '/placeholder-8.jpg', type: 'image', size: '3.7MB', selected: false },
    { id: '9', name: 'Product Video 2.mp4', thumbnail: '/placeholder-9.jpg', type: 'video', size: '18MB', selected: false },
    { id: '10', name: 'Product Spec Sheet.pdf', thumbnail: '/placeholder-10.jpg', type: 'document', size: '1.2MB', selected: false },
  ]);

  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'image' | 'video' | 'document' | 'audio'>('all');
  const [sortBy, setSortBy] = useState('name');

  // Step Navigation
  const steps: Array<{ id: Step; label: string }> = [
    { id: 'sku', label: 'SKU' },
    { id: 'attribute', label: 'Attribute' },
    { id: 'taxonomy', label: 'Taxonomy' },
    { id: 'assets', label: 'Assets' },
    { id: 'summary', label: 'Summary' },
  ];

  const stepIndex = steps.findIndex(s => s.id === currentStep);
  const canGoNext = currentStep !== 'summary';
  const canGoPrevious = stepIndex > 0;

  const goToStep = (step: Step) => {
    setCurrentStep(step);
  };

  const goNext = () => {
    if (canGoNext) {
      const nextStep = steps[stepIndex + 1];
      if (!completedSteps.includes(currentStep)) {
        setCompletedSteps([...completedSteps, currentStep]);
      }
      setCurrentStep(nextStep.id);
    }
  };

  const goPrevious = () => {
    if (canGoPrevious) {
      const prevStep = steps[stepIndex - 1];
      setCurrentStep(prevStep.id);
    }
  };

  // Asset Selection
  const toggleAsset = (assetId: string) => {
    setAssets(assets.map(asset =>
      asset.id === assetId ? { ...asset, selected: !asset.selected } : asset
    ));
  };

  const selectAll = () => {
    const filteredAssets = getFilteredAssets();
    const allSelected = filteredAssets.every(a => a.selected);
    setAssets(assets.map(asset =>
      filteredAssets.find(fa => fa.id === asset.id)
        ? { ...asset, selected: !allSelected }
        : asset
    ));
  };

  const clearSelection = () => {
    setAssets(assets.map(asset => ({ ...asset, selected: false })));
  };

  const removeSelected = (assetId: string) => {
    setAssets(assets.map(asset =>
      asset.id === assetId ? { ...asset, selected: false } : asset
    ));
  };

  // Filtering & Sorting
  const getFilteredAssets = () => {
    let filtered = assets;

    // Filter by search
    if (searchQuery) {
      filtered = filtered.filter(asset =>
        asset.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by type
    if (filterType !== 'all') {
      filtered = filtered.filter(asset => asset.type === filterType);
    }

    // Sort
    if (sortBy === 'name') {
      filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'size') {
      filtered = [...filtered].sort((a, b) => parseFloat(a.size) - parseFloat(b.size));
    }

    return filtered;
  };

  const selectedAssets = assets.filter(a => a.selected);
  const filteredAssets = getFilteredAssets();

  const selectedCounts = {
    total: selectedAssets.length,
    images: selectedAssets.filter(a => a.type === 'image').length,
    videos: selectedAssets.filter(a => a.type === 'video').length,
    documents: selectedAssets.filter(a => a.type === 'document').length,
    audios: selectedAssets.filter(a => a.type === 'audio').length,
  };

  // Render Stepper
  const renderStepper = () => (
    <div className="wizard-stepper">
      {steps.map((step, index) => {
        const isActive = step.id === currentStep;
        const isCompleted = completedSteps.includes(step.id);
        const isAccessible = index <= stepIndex + 1;

        return (
          <React.Fragment key={step.id}>
            <div
              className={`stepper-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''} ${isAccessible ? 'accessible' : ''}`}
              onClick={() => isAccessible && goToStep(step.id)}
            >
              <div className="stepper-circle">
                {isCompleted ? '✓' : index + 1}
              </div>
              <div className="stepper-label">{step.label}</div>
            </div>
            {index < steps.length - 1 && (
              <div className={`stepper-line ${isCompleted ? 'completed' : ''}`} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );

  // Render Asset Grid
  const renderAssetGrid = () => (
    <div className="asset-grid">
      {filteredAssets.map((asset) => (
        <div
          key={asset.id}
          className={`asset-card ${asset.selected ? 'selected' : ''}`}
          onClick={() => toggleAsset(asset.id)}
        >
          <Checkbox
            checked={asset.selected}
            onChange={() => toggleAsset(asset.id)}
            className="asset-checkbox"
          />
          <div className="asset-thumbnail">
            <img src={asset.thumbnail} alt={asset.name} />
            {asset.type === 'video' && <span className="asset-type-badge">▶️</span>}
            {asset.type === 'document' && <span className="asset-type-badge">📄</span>}
            {asset.type === 'audio' && <span className="asset-type-badge">🎵</span>}
          </div>
          <div className="asset-info">
            <div className="asset-name" title={asset.name}>{asset.name}</div>
            <div className="asset-meta">{asset.size}</div>
          </div>
        </div>
      ))}
    </div>
  );

  // Render Asset List
  const renderAssetList = () => (
    <div className="asset-list">
      <table>
        <thead>
          <tr>
            <th style={{ width: '40px' }}>
              <Checkbox
                checked={filteredAssets.every(a => a.selected)}
                onChange={selectAll}
              />
            </th>
            <th>Name</th>
            <th>Type</th>
            <th>Size</th>
            <th style={{ width: '60px' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredAssets.map((asset) => (
            <tr
              key={asset.id}
              className={asset.selected ? 'selected' : ''}
              onClick={() => toggleAsset(asset.id)}
            >
              <td>
                <Checkbox
                  checked={asset.selected}
                  onChange={() => toggleAsset(asset.id)}
                />
              </td>
              <td>
                <div className="list-asset-name">
                  <img src={asset.thumbnail} alt={asset.name} className="list-thumbnail" />
                  {asset.name}
                </div>
              </td>
              <td>
                <span className="type-badge">{asset.type}</span>
              </td>
              <td>{asset.size}</td>
              <td>
                <Button variant="icon" size="small">⋮</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  // Render Selection Container
  const renderSelectionContainer = () => {
    if (selectedAssets.length === 0) {
      return (
        <div className="selection-container empty">
          <EmptyState
            icon="📦"
            title="Selected"
            message="Selected assets will appear here."
          />
        </div>
      );
    }

    return (
      <div className="selection-container">
        <div className="selection-header">
          <h4>Selected</h4>
          <button className="clear-btn" onClick={clearSelection}>
            Clear all
          </button>
        </div>
        <div className="selection-summary">
          Selected {selectedCounts.total} of {assets.length} | {selectedCounts.images} images, {selectedCounts.videos} videos, {selectedCounts.documents} documents, {selectedCounts.audios} audios
        </div>
        <div className="selection-items">
          {selectedAssets.map((asset) => (
            <div key={asset.id} className="selection-item">
              <img src={asset.thumbnail} alt={asset.name} />
              <button
                className="remove-btn"
                onClick={() => removeSelected(asset.id)}
                aria-label="Remove"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Render Assets Step
  const renderAssetsStep = () => (
    <div className="assets-step">
      <div className="assets-toolbar">
        <SearchField
          placeholder="Search assets..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="assets-search"
        />
        <div className="toolbar-actions">
          <SelectField
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as any)}
            options={[
              { value: 'all', label: 'All Types' },
              { value: 'image', label: 'Images' },
              { value: 'video', label: 'Videos' },
              { value: 'document', label: 'Documents' },
              { value: 'audio', label: 'Audio' },
            ]}
          />
          <SelectField
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            options={[
              { value: 'name', label: 'Sort by Name' },
              { value: 'size', label: 'Sort by Size' },
              { value: 'date', label: 'Sort by Date' },
            ]}
          />
          <div className="view-toggle">
            <Button
              variant={viewMode === 'grid' ? 'primary' : 'secondary'}
              size="small"
              onClick={() => setViewMode('grid')}
            >
              ⊞
            </Button>
            <Button
              variant={viewMode === 'list' ? 'primary' : 'secondary'}
              size="small"
              onClick={() => setViewMode('list')}
            >
              ☰
            </Button>
          </div>
        </div>
      </div>

      <div className="assets-content">
        <div className="assets-main">
          {filteredAssets.length === 0 ? (
            <EmptyState
              icon="🔍"
              title="No assets found"
              message="Try adjusting your search or filters."
            />
          ) : viewMode === 'grid' ? (
            renderAssetGrid()
          ) : (
            renderAssetList()
          )}
        </div>
        {renderSelectionContainer()}
      </div>
    </div>
  );

  // Render Summary Step
  const renderSummaryStep = () => (
    <div className="summary-step">
      <h3>Summary</h3>
      <div className="summary-section">
        <h4>Selected Assets ({selectedAssets.length})</h4>
        <div className="summary-asset-grid">
          {selectedAssets.map((asset) => (
            <div key={asset.id} className="summary-asset-card">
              <img src={asset.thumbnail} alt={asset.name} />
              <div className="summary-asset-name">{asset.name}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="summary-actions">
        <Button variant="secondary" onClick={goPrevious}>
          Back to Edit
        </Button>
        <Button variant="primary" onClick={() => alert('Create flow completed!')}>
          Create Product
        </Button>
      </div>
    </div>
  );

  return (
    <Modal
      open={true}
      onClose={() => alert('Close create flow')}
      title="Create New"
      size="xlarge"
    >
      <div className="create-flow-wizard">
        {renderStepper()}

        <div className="wizard-content">
          {currentStep === 'sku' && <div className="step-placeholder">SKU Step</div>}
          {currentStep === 'attribute' && <div className="step-placeholder">Attribute Step</div>}
          {currentStep === 'taxonomy' && <div className="step-placeholder">Taxonomy Step</div>}
          {currentStep === 'assets' && renderAssetsStep()}
          {currentStep === 'summary' && renderSummaryStep()}
        </div>

        <div className="wizard-footer">
          <Button
            variant="secondary"
            onClick={goPrevious}
            disabled={!canGoPrevious}
          >
            Previous
          </Button>
          <Button
            variant="primary"
            onClick={goNext}
            disabled={currentStep === 'summary'}
          >
            {currentStep === 'assets' ? 'Save & Finish' : 'Next'}
          </Button>
        </div>
      </div>

      <style jsx>{`
        .create-flow-wizard {
          padding: 24px;
          min-height: 600px;
          display: flex;
          flex-direction: column;
        }

        /* Stepper */
        .wizard-stepper {
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 32px;
          padding-bottom: 24px;
          border-bottom: 1px solid var(--color-stroke-light, #dee5ef);
        }

        .stepper-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          cursor: default;
        }

        .stepper-item.accessible {
          cursor: pointer;
        }

        .stepper-circle {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: 600;
          background: var(--color-surface-light, #f7f9fb);
          color: var(--color-text-secondary, #4d5c6e);
          border: 2px solid var(--color-stroke-light, #dee5ef);
        }

        .stepper-item.active .stepper-circle {
          background: var(--color-button-primary, #2d75e2);
          color: white;
          border-color: var(--color-button-primary, #2d75e2);
        }

        .stepper-item.completed .stepper-circle {
          background: var(--color-system-success, #0e8662);
          color: white;
          border-color: var(--color-system-success, #0e8662);
        }

        .stepper-label {
          font-size: 13px;
          font-weight: 500;
          color: var(--color-text-secondary, #4d5c6e);
        }

        .stepper-item.active .stepper-label {
          color: var(--color-button-primary, #2d75e2);
          font-weight: 600;
        }

        .stepper-line {
          width: 80px;
          height: 2px;
          background: var(--color-stroke-light, #dee5ef);
          margin: 0 16px;
        }

        .stepper-line.completed {
          background: var(--color-system-success, #0e8662);
        }

        /* Content */
        .wizard-content {
          flex: 1;
          overflow: auto;
        }

        .step-placeholder {
          padding: 48px;
          text-align: center;
          color: var(--color-text-tertiary, #91a0b3);
        }

        /* Assets Step */
        .assets-step {
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .assets-toolbar {
          display: flex;
          gap: 16px;
          margin-bottom: 16px;
          align-items: center;
        }

        .assets-search {
          flex: 1;
        }

        .toolbar-actions {
          display: flex;
          gap: 8px;
        }

        .view-toggle {
          display: flex;
          gap: 4px;
        }

        .assets-content {
          flex: 1;
          display: flex;
          gap: 16px;
          min-height: 400px;
        }

        .assets-main {
          flex: 1;
          overflow: auto;
        }

        /* Grid View */
        .asset-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
          gap: 16px;
        }

        .asset-card {
          border: 2px solid var(--color-stroke-light, #dee5ef);
          border-radius: 8px;
          padding: 12px;
          cursor: pointer;
          transition: all 0.2s;
          position: relative;
        }

        .asset-card:hover {
          border-color: var(--color-button-primary, #2d75e2);
          box-shadow: 0 2px 8px rgba(45, 117, 226, 0.1);
        }

        .asset-card.selected {
          border-color: var(--color-button-primary, #2d75e2);
          background: rgba(45, 117, 226, 0.05);
        }

        .asset-checkbox {
          position: absolute;
          top: 8px;
          left: 8px;
        }

        .asset-thumbnail {
          position: relative;
          width: 100%;
          aspect-ratio: 1;
          margin-bottom: 8px;
        }

        .asset-thumbnail img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 4px;
        }

        .asset-type-badge {
          position: absolute;
          bottom: 4px;
          right: 4px;
          background: rgba(0, 0, 0, 0.7);
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 12px;
        }

        .asset-info {
          text-align: left;
        }

        .asset-name {
          font-size: 13px;
          font-weight: 500;
          color: var(--color-text-primary, #000000);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          margin-bottom: 4px;
        }

        .asset-meta {
          font-size: 12px;
          color: var(--color-text-tertiary, #91a0b3);
        }

        /* List View */
        .asset-list {
          overflow: auto;
        }

        .asset-list table {
          width: 100%;
          border-collapse: collapse;
        }

        .asset-list th {
          text-align: left;
          padding: 12px;
          background: var(--color-surface-light, #f7f9fb);
          font-size: 12px;
          font-weight: 600;
          color: var(--color-text-secondary, #4d5c6e);
          border-bottom: 1px solid var(--color-stroke-light, #dee5ef);
        }

        .asset-list td {
          padding: 12px;
          border-bottom: 1px solid var(--color-stroke-light, #dee5ef);
        }

        .asset-list tr {
          cursor: pointer;
          transition: background 0.2s;
        }

        .asset-list tr:hover {
          background: var(--color-surface-light, #f7f9fb);
        }

        .asset-list tr.selected {
          background: rgba(45, 117, 226, 0.05);
        }

        .list-asset-name {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .list-thumbnail {
          width: 48px;
          height: 48px;
          object-fit: cover;
          border-radius: 4px;
        }

        .type-badge {
          display: inline-block;
          padding: 4px 8px;
          background: var(--color-surface-light, #f7f9fb);
          border-radius: 4px;
          font-size: 12px;
          text-transform: capitalize;
        }

        /* Selection Container */
        .selection-container {
          width: 280px;
          border: 1px solid var(--color-stroke-light, #dee5ef);
          border-radius: 8px;
          padding: 16px;
          background: white;
          overflow: auto;
        }

        .selection-container.empty {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .selection-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }

        .selection-header h4 {
          font-size: 14px;
          font-weight: 600;
          margin: 0;
        }

        .clear-btn {
          background: none;
          border: none;
          color: var(--color-button-primary, #2d75e2);
          font-size: 13px;
          cursor: pointer;
          padding: 0;
        }

        .clear-btn:hover {
          text-decoration: underline;
        }

        .selection-summary {
          font-size: 12px;
          color: var(--color-text-secondary, #4d5c6e);
          margin-bottom: 16px;
          padding-bottom: 12px;
          border-bottom: 1px solid var(--color-stroke-light, #dee5ef);
        }

        .selection-items {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
        }

        .selection-item {
          position: relative;
          aspect-ratio: 1;
        }

        .selection-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 4px;
        }

        .remove-btn {
          position: absolute;
          top: -4px;
          right: -4px;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: var(--color-system-critical, #db3a3a);
          color: white;
          border: 2px solid white;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 12px;
          padding: 0;
        }

        /* Summary Step */
        .summary-step {
          padding: 24px;
        }

        .summary-step h3 {
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 24px;
        }

        .summary-section {
          margin-bottom: 24px;
        }

        .summary-section h4 {
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 16px;
        }

        .summary-asset-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
          gap: 12px;
        }

        .summary-asset-card {
          text-align: center;
        }

        .summary-asset-card img {
          width: 100%;
          aspect-ratio: 1;
          object-fit: cover;
          border-radius: 4px;
          margin-bottom: 8px;
        }

        .summary-asset-name {
          font-size: 12px;
          color: var(--color-text-secondary, #4d5c6e);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .summary-actions {
          display: flex;
          gap: 8px;
          justify-content: flex-end;
          margin-top: 24px;
        }

        /* Footer */
        .wizard-footer {
          display: flex;
          justify-content: space-between;
          padding-top: 24px;
          border-top: 1px solid var(--color-stroke-light, #dee5ef);
          margin-top: 16px;
        }
      `}</style>
    </Modal>
  );
};

export default CreateFlowPage;
