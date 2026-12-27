'use client';

import { Check, ChevronDown } from 'lucide-react';
import { type KeyboardEvent, useEffect, useId, useRef, useState } from 'react';

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
}

interface SelectProps<T extends string> {
  options: readonly SelectOption<T>[];
  value: T | null;
  onChange: (value: T) => void;
  label?: string;
  placeholder?: string;
  /** Имя поля, если селект используется внутри формы */
  name?: string;
  id?: string;
  disabled?: boolean;
  className?: string;
  'aria-label'?: string;
}

const TYPEAHEAD_RESET_MS = 500;

export const Select = <T extends string>({
  options,
  value,
  onChange,
  label,
  placeholder = 'Выберите',
  name,
  id,
  disabled = false,
  className = '',
  'aria-label': ariaLabel,
}: SelectProps<T>) => {
  const generatedId = useId();
  const triggerId = id ?? generatedId;
  const listId = `${triggerId}-list`;
  const getOptionId = (index: number) => `${triggerId}-option-${index}`;

  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const listRef = useRef<HTMLDivElement>(null);
  const typeahead = useRef({ query: '', time: 0 });

  const selectedIndex = options.findIndex((option) => option.value === value);
  const selected = options[selectedIndex];
  const lastIndex = options.length - 1;

  useEffect(() => {
    if (!isOpen) return;
    listRef.current?.children[activeIndex]?.scrollIntoView({ block: 'nearest' });
  }, [isOpen, activeIndex]);

  const open = (index = Math.max(selectedIndex, 0)) => {
    setActiveIndex(Math.min(index, lastIndex));
    setIsOpen(true);
  };

  const choose = (index: number) => {
    const option = options[index];
    if (option && option.value !== value) onChange(option.value);
    setIsOpen(false);
  };

  const findByTyping = (char: string, time: number) => {
    const isContinued = time - typeahead.current.time < TYPEAHEAD_RESET_MS;
    const query = (isContinued ? typeahead.current.query : '') + char.toLowerCase();
    typeahead.current = { query, time };

    // Первый символ ищем со следующего пункта, чтобы повторное нажатие листало совпадения
    const current = isOpen ? activeIndex : selectedIndex;
    const start = query.length === 1 ? current + 1 : Math.max(current, 0);

    for (let step = 0; step < options.length; step++) {
      const index = (start + step) % options.length;
      if (options[index].label.toLowerCase().startsWith(query)) {
        open(index);
        return;
      }
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const { key } = event;

    if (key === 'Tab') {
      setIsOpen(false);
      return;
    }

    if (key === 'Escape') {
      if (isOpen) {
        event.preventDefault();
        setIsOpen(false);
      }
      return;
    }

    if (key === 'Enter' || key === ' ') {
      event.preventDefault();
      if (isOpen) choose(activeIndex);
      else open();
      return;
    }

    if (key === 'ArrowDown' || key === 'ArrowUp') {
      event.preventDefault();
      if (!isOpen) open();
      else if (key === 'ArrowDown') setActiveIndex(Math.min(activeIndex + 1, lastIndex));
      else setActiveIndex(Math.max(activeIndex - 1, 0));
      return;
    }

    if (key === 'Home' || key === 'End') {
      event.preventDefault();
      open(key === 'Home' ? 0 : lastIndex);
      return;
    }

    if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      findByTyping(key, event.timeStamp);
    }
  };

  return (
    <div className={className}>
      {label && (
        <label htmlFor={triggerId} className="mb-2 block text-sm font-semibold text-foreground">
          {label}
        </label>
      )}

      <div className="relative">
        <button
          type="button"
          id={triggerId}
          role="combobox"
          aria-label={ariaLabel}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={listId}
          aria-activedescendant={isOpen && activeIndex >= 0 ? getOptionId(activeIndex) : undefined}
          disabled={disabled}
          onClick={(event) => {
            // Safari не фокусирует кнопку по клику, а закрытие завязано на blur
            event.currentTarget.focus();
            if (isOpen) setIsOpen(false);
            else open();
          }}
          onKeyDown={handleKeyDown}
          onBlur={() => setIsOpen(false)}
          className={`flex h-12 w-full cursor-pointer items-center justify-between gap-3 rounded-[12px] border bg-surface px-4 text-left text-sm outline-none transition-colors hover:bg-surface-hover focus-visible:border-primary disabled:pointer-events-none disabled:opacity-50 ${
            isOpen ? 'border-primary' : 'border-transparent'
          }`}
        >
          <span className={`truncate ${selected ? 'text-foreground' : 'text-muted-foreground'}`}>
            {selected?.label ?? placeholder}
          </span>
          <ChevronDown
            aria-hidden="true"
            className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        <div
          ref={listRef}
          id={listId}
          role="listbox"
          tabIndex={-1}
          aria-label={label ?? ariaLabel ?? placeholder}
          hidden={!isOpen}
          // Фокус остаётся на кнопке, иначе blur закроет список до клика
          onMouseDown={(event) => event.preventDefault()}
          className="absolute inset-x-0 top-full z-50 mt-2 max-h-64 overflow-y-auto rounded-[12px] border border-border bg-surface p-1.5 shadow-lg"
        >
          {options.map((option, index) => {
            const isSelected = index === selectedIndex;

            return (
              // biome-ignore lint/a11y/useKeyWithClickEvents: клавиатура обрабатывается на кнопке
              <div
                key={option.value}
                id={getOptionId(index)}
                role="option"
                tabIndex={-1}
                aria-selected={isSelected}
                onClick={() => choose(index)}
                onMouseMove={() => setActiveIndex(index)}
                className={`flex cursor-pointer items-center justify-between gap-3 rounded-[8px] px-3 py-2.5 text-sm text-foreground ${
                  index === activeIndex ? 'bg-panel' : ''
                } ${isSelected ? 'font-semibold' : ''}`}
              >
                <span className="truncate">{option.label}</span>
                {isSelected && (
                  <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {name && <input type="hidden" name={name} value={value ?? ''} disabled={disabled} />}
    </div>
  );
};
