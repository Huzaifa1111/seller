import { Text } from '@/components/ui/text';

interface FormatDateProps {
  date: Date | string;
  format?: string;
  className?: string;
}

export function FormatDate({ date, format = 'MMM DD, YYYY', className = '' }: FormatDateProps) {
  const formatDate = (date: Date | string, format: string): string => {
    const d = new Date(date);
    
    if (isNaN(d.getTime())) {
      return 'Invalid Date';
    }

    const options: Intl.DateTimeFormatOptions = {};
    
    switch (format) {
      case 'MMM DD, HH:mm':
        options.month = 'short';
        options.day = 'numeric';
        options.hour = '2-digit';
        options.minute = '2-digit';
        options.hour12 = false;
        break;
      case 'MMM DD, YYYY HH:mm':
        options.year = 'numeric';
        options.month = 'short';
        options.day = 'numeric';
        options.hour = '2-digit';
        options.minute = '2-digit';
        options.hour12 = false;
        break;
      case 'MMM DD, YYYY':
      default:
        options.year = 'numeric';
        options.month = 'short';
        options.day = 'numeric';
        break;
    }

    return d.toLocaleDateString('en-US', options);
  };

  return (
    <Text className={className}>
      {formatDate(date, format)}
    </Text>
  );
}