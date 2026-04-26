import { humanizeStatus } from '../utils/formatters.js';

export default function StatusBadge({ status }) {
  return <span className={`badge status-${status}`}>{humanizeStatus(status)}</span>;
}
