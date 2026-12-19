import { useEffect, useRef, useState } from 'react';
import {
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from '../Icons/AppleIcons';
import {
  MONTH_NAMES_ES,
  MONTH_PICKER_ES,
  WEEKDAYS_ES,
  compareDates,
  formatDisplayDate,
  formatISODate,
  formatLongDate,
  getDaysInMonth,
  getMondayFirstOffset,
  getTodayParsed,
  parseISODate,
  type ParsedDate,
} from './datePickerUtils';
import './DatePicker.css';

export interface DatePickerProps {
  id?: string;
  label?: string;
  value: string;
  onChange: (isoDate: string) => void;
  placeholder?: string;
  minYear?: number;
  maxDate?: string;
  defaultYear?: number;
  variant?: 'grouped' | 'field';
  hasError?: boolean;
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  startInMonthYearWhenEmpty?: boolean;
}

export function DatePicker({
  id,
  label,
  value,
  onChange,
  placeholder = 'Seleccionar',
  minYear = 1920,
  maxDate,
  defaultYear = 2000,
  variant = 'grouped',
  hasError = false,
  isOpen: controlledOpen,
  onOpenChange,
  startInMonthYearWhenEmpty = true,
}: DatePickerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const yearListRef = useRef<HTMLDivElement>(null);

  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const isCurrentlyOpen =
    controlledOpen !== undefined ? controlledOpen : uncontrolledOpen;

  const parsedValue = parseISODate(value);
  const today = getTodayParsed();
  const parsedMaxDate = (maxDate ? parseISODate(maxDate) : null) ?? today;
  const maxYear = parsedMaxDate.year;
  const clampedDefaultYear = Math.max(minYear, Math.min(maxYear, defaultYear));

  const [viewYear, setViewYear] = useState<number>(
    () => parsedValue?.year ?? clampedDefaultYear
  );
  const [viewMonth, setViewMonth] = useState<number>(
    () => parsedValue?.month ?? 5
  );
  const [pickerView, setPickerView] = useState<'days' | 'month-year'>(() =>
    parsedValue || !startInMonthYearWhenEmpty ? 'days' : 'month-year'
  );

  const setOpen = (next: boolean) => {
    if (onOpenChange) {
      onOpenChange(next);
    } else {
      setUncontrolledOpen(next);
    }
  };

  const handleToggleOpen = () => {
    const nextOpen = !isCurrentlyOpen;
    if (nextOpen) {
      if (parsedValue) {
        setViewYear(parsedValue.year);
        setViewMonth(parsedValue.month);
        setPickerView('days');
      } else {
        setViewYear(clampedDefaultYear);
        setViewMonth(5);
        setPickerView(startInMonthYearWhenEmpty ? 'month-year' : 'days');
      }
    }
    setOpen(nextOpen);
  };

  // Close field popover on outside click or Escape
  useEffect(() => {
    if (!isCurrentlyOpen || variant !== 'field') return;

    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        if (onOpenChange) {
          onOpenChange(false);
        } else {
          setUncontrolledOpen(false);
        }
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (onOpenChange) {
          onOpenChange(false);
        } else {
          setUncontrolledOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCurrentlyOpen, variant, onOpenChange]);

  // Center active year inside the scrollable year column without calling setState
  useEffect(() => {
    if (!isCurrentlyOpen || pickerView !== 'month-year') return;
    const listEl = yearListRef.current;
    if (!listEl) return;
    const activeBtn = listEl.querySelector<HTMLButtonElement>(
      `[data-year="${viewYear}"]`
    );
    if (activeBtn) {
      const targetTop =
        activeBtn.offsetTop - listEl.clientHeight / 2 + activeBtn.offsetHeight / 2;
      listEl.scrollTop = Math.max(0, targetTop);
    }
  }, [isCurrentlyOpen, pickerView, viewYear]);

  const canGoPrevMonth = !(viewYear === minYear && viewMonth === 0);
  const canGoNextMonth = !(
    viewYear > parsedMaxDate.year ||
    (viewYear === parsedMaxDate.year && viewMonth >= parsedMaxDate.month)
  );

  const handlePrevMonth = () => {
    if (!canGoPrevMonth) return;
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (!canGoNextMonth) return;
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleSelectDay = (day: number) => {
    const candidate: ParsedDate = { year: viewYear, month: viewMonth, day };
    if (candidate.year < minYear || compareDates(candidate, parsedMaxDate) > 0) {
      return;
    }
    onChange(formatISODate(candidate));
    if (variant === 'field') {
      setOpen(false);
    }
  };

  const handleSelectYear = (year: number) => {
    setViewYear(year);
    if (year === parsedMaxDate.year && viewMonth > parsedMaxDate.month) {
      setViewMonth(parsedMaxDate.month);
    }
  };

  const handleSelectMonth = (monthIdx: number) => {
    if (viewYear === parsedMaxDate.year && monthIdx > parsedMaxDate.month) {
      return;
    }
    setViewMonth(monthIdx);
    if (parsedValue) {
      const clampedDay = Math.min(
        parsedValue.day,
        getDaysInMonth(viewYear, monthIdx)
      );
      const candidate: ParsedDate = {
        year: viewYear,
        month: monthIdx,
        day: clampedDay,
      };
      if (compareDates(candidate, parsedMaxDate) <= 0) {
        onChange(formatISODate(candidate));
      }
    }
    setPickerView('days');
  };

  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const startOffset = getMondayFirstOffset(viewYear, viewMonth);
  const years = Array.from(
    { length: maxYear - minYear + 1 },
    (_, i) => maxYear - i
  );

  const displayText = formatDisplayDate(value);
  const longText = formatLongDate(value);

  const calendarPanel = (
    <div className="mt-dp-panel">
      {/* Header */}
      <div className="mt-dp-header">
        <button
          type="button"
          className={`mt-dp-month-toggle ${
            pickerView === 'month-year' ? 'is-open' : ''
          }`}
          onClick={() =>
            setPickerView((prev) =>
              prev === 'days' ? 'month-year' : 'days'
            )
          }
          aria-expanded={pickerView === 'month-year'}
        >
          <span>
            {MONTH_NAMES_ES[viewMonth]} {viewYear}
          </span>
          <ChevronRightIcon size={15} className="mt-dp-toggle-chevron" />
        </button>

        {pickerView === 'days' ? (
          <div className="mt-dp-nav-arrows">
            <button
              type="button"
              className="mt-dp-arrow-btn"
              onClick={handlePrevMonth}
              disabled={!canGoPrevMonth}
              aria-label="Mes anterior"
            >
              <ChevronLeftIcon size={17} />
            </button>
            <button
              type="button"
              className="mt-dp-arrow-btn"
              onClick={handleNextMonth}
              disabled={!canGoNextMonth}
              aria-label="Mes siguiente"
            >
              <ChevronRightIcon size={17} />
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="mt-dp-jump-days"
            onClick={() => setPickerView('days')}
          >
            <span>Elegir día</span>
            <ChevronRightIcon size={14} />
          </button>
        )}
      </div>

      {/* Days Grid View */}
      {pickerView === 'days' && (
        <div className="mt-dp-days-view">
          <div className="mt-dp-weekdays" aria-hidden="true">
            {WEEKDAYS_ES.map((wd) => (
              <span key={wd}>{wd}</span>
            ))}
          </div>

          <div className="mt-dp-grid" role="grid" aria-label="Días del mes">
            {Array.from({ length: startOffset }, (_, i) => (
              <span key={`empty-${i}`} className="mt-dp-cell-empty" />
            ))}

            {Array.from({ length: daysInMonth }, (_, i) => {
              const day = i + 1;
              const candidate: ParsedDate = {
                year: viewYear,
                month: viewMonth,
                day,
              };
              const isSelected =
                parsedValue !== null && compareDates(candidate, parsedValue) === 0;
              const isToday = compareDates(candidate, today) === 0;
              const isDisabled =
                candidate.year < minYear ||
                compareDates(candidate, parsedMaxDate) > 0;

              return (
                <button
                  key={day}
                  type="button"
                  disabled={isDisabled}
                  aria-pressed={isSelected}
                  aria-label={`${day} de ${MONTH_NAMES_ES[viewMonth]} de ${viewYear}`}
                  className={`mt-dp-day tabular ${
                    isSelected ? 'is-selected' : ''
                  } ${isToday && !isSelected ? 'is-today' : ''}`}
                  onClick={() => handleSelectDay(day)}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Quick Year & Month View */}
      {pickerView === 'month-year' && (
        <div className="mt-dp-my-view">
          <div
            ref={yearListRef}
            className="mt-dp-year-col"
            role="listbox"
            aria-label="Seleccionar año"
          >
            {years.map((yr) => {
              const isActive = yr === viewYear;
              return (
                <button
                  key={yr}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  data-year={yr}
                  className={`mt-dp-year-btn tabular ${
                    isActive ? 'is-active' : ''
                  }`}
                  onClick={() => handleSelectYear(yr)}
                >
                  {yr}
                </button>
              );
            })}
          </div>

          <div
            className="mt-dp-month-grid"
            role="group"
            aria-label="Seleccionar mes"
          >
            {MONTH_PICKER_ES.map((mLabel, monthIdx) => {
              const isSelected = monthIdx === viewMonth;
              const isDisabled =
                viewYear === parsedMaxDate.year &&
                monthIdx > parsedMaxDate.month;
              return (
                <button
                  key={mLabel}
                  type="button"
                  disabled={isDisabled}
                  aria-pressed={isSelected}
                  className={`mt-dp-month-btn ${
                    isSelected ? 'is-selected' : ''
                  }`}
                  onClick={() => handleSelectMonth(monthIdx)}
                >
                  {mLabel}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Footer Strip */}
      <div className="mt-dp-footer">
        <span className="mt-dp-summary">
          {longText || 'Elige año, mes y día'}
        </span>
        <button
          type="button"
          className="mt-dp-done-btn"
          onClick={() => setOpen(false)}
        >
          Listo
        </button>
      </div>
    </div>
  );

  if (variant === 'field') {
    return (
      <div className="mt-dp-field-wrap" ref={containerRef}>
        <button
          id={id}
          type="button"
          className={`mt-dp-field-trigger ${isCurrentlyOpen ? 'is-open' : ''} ${
            hasError ? 'has-error' : ''
          }`}
          aria-expanded={isCurrentlyOpen}
          aria-haspopup="dialog"
          onClick={handleToggleOpen}
        >
          <CalendarIcon size={17} className="mt-dp-field-icon" />
          <span
            className={`tabular ${
              displayText ? 'mt-dp-field-value' : 'mt-dp-field-placeholder'
            }`}
          >
            {displayText || placeholder}
          </span>
        </button>

        {isCurrentlyOpen && (
          <div className="mt-dp-popover" role="dialog" aria-label="Selector de fecha">
            {calendarPanel}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="mt-dp-grouped-wrap" ref={containerRef}>
      <button
        id={id}
        type="button"
        className={`mt-dp-grouped-row ${hasError ? 'has-error' : ''}`}
        aria-expanded={isCurrentlyOpen}
        onClick={handleToggleOpen}
      >
        <span className="mt-dp-grouped-label">{label}</span>
        <span
          className={`mt-dp-grouped-pill tabular ${
            isCurrentlyOpen ? 'is-active' : ''
          } ${!displayText ? 'is-placeholder' : ''}`}
        >
          {displayText || placeholder}
        </span>
      </button>

      <div className={`mt-dp-drawer ${isCurrentlyOpen ? 'open' : ''}`}>
        <div className="mt-dp-drawer-inner">{calendarPanel}</div>
      </div>
    </div>
  );
}

export default DatePicker;

