import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from 'react-query';
import Layout from '../src/components/Layout';
import Card, { StatCard } from '../src/components/Card';
import DataTable, { StatusBadge, RiskBadge } from '../src/components/DataTable';
import Modal from '../src/components/Modal';
import Form, { FormField } from '../src/components/Form';

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false } },
});

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>{children}</BrowserRouter>
  </QueryClientProvider>
);

describe('Layout Component', () => {
  it('renders navigation links', () => {
    render(
      <Layout>
        <div>Content</div>
      </Layout>,
      { wrapper }
    );

    expect(screen.getByText('护理班次交接协同台')).toBeInTheDocument();
    expect(screen.getByText('业务入口')).toBeInTheDocument();
    expect(screen.getByText('班次模板')).toBeInTheDocument();
    expect(screen.getByText('护理人员')).toBeInTheDocument();
  });

  it('renders children content', () => {
    render(
      <Layout>
        <div>Test Content</div>
      </Layout>,
      { wrapper }
    );

    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });
});

describe('Card Component', () => {
  it('renders card with title', () => {
    render(<Card title="Test Card">Content</Card>, { wrapper });
    expect(screen.getByText('Test Card')).toBeInTheDocument();
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('renders stat card with value', () => {
    render(<StatCard title="Total" value={10} />, { wrapper });
    expect(screen.getByText('Total')).toBeInTheDocument();
    expect(screen.getByText('10')).toBeInTheDocument();
  });
});

describe('DataTable Component', () => {
  it('renders table with headers', () => {
    const headers = [
      { key: 'name', label: '名称' },
      { key: 'status', label: '状态' },
    ];
    const data = [
      { id: 1, name: '测试1', status: 'active' },
      { id: 2, name: '测试2', status: 'pending' },
    ];

    render(
      <DataTable
        headers={headers}
        data={data}
        renderRow={(row) => (
          <>
            <td>{row.name}</td>
            <td>{row.status}</td>
          </>
        )}
      />,
      { wrapper }
    );

    expect(screen.getByText('名称')).toBeInTheDocument();
    expect(screen.getByText('状态')).toBeInTheDocument();
    expect(screen.getByText('测试1')).toBeInTheDocument();
    expect(screen.getByText('测试2')).toBeInTheDocument();
  });

  it('renders empty state when no data', () => {
    const headers = [{ key: 'name', label: '名称' }];

    render(<DataTable headers={headers} data={[]} renderRow={() => null} />, { wrapper });
    expect(screen.getByText('暂无数据')).toBeInTheDocument();
  });
});

describe('StatusBadge Component', () => {
  it('renders active status', () => {
    render(<StatusBadge status="active" />, { wrapper });
    expect(screen.getByText('活跃')).toBeInTheDocument();
  });

  it('renders pending status', () => {
    render(<StatusBadge status="pending" />, { wrapper });
    expect(screen.getByText('待处理')).toBeInTheDocument();
  });

  it('renders exception status', () => {
    render(<StatusBadge status="exception" />, { wrapper });
    expect(screen.getByText('异常')).toBeInTheDocument();
  });
});

describe('RiskBadge Component', () => {
  it('renders low risk', () => {
    render(<RiskBadge level="low" />, { wrapper });
    expect(screen.getByText('低风险')).toBeInTheDocument();
  });

  it('renders high risk', () => {
    render(<RiskBadge level="high" />, { wrapper });
    expect(screen.getByText('高风险')).toBeInTheDocument();
  });

  it('renders critical risk', () => {
    render(<RiskBadge level="critical" />, { wrapper });
    expect(screen.getByText('严重')).toBeInTheDocument();
  });
});

describe('Modal Component', () => {
  it('renders when open', () => {
    render(
      <Modal isOpen={true} onClose={() => {}} title="Test Modal">
        Modal Content
      </Modal>,
      { wrapper }
    );

    expect(screen.getByText('Test Modal')).toBeInTheDocument();
    expect(screen.getByText('Modal Content')).toBeInTheDocument();
  });

  it('does not render when closed', () => {
    render(
      <Modal isOpen={false} onClose={() => {}} title="Test Modal">
        Modal Content
      </Modal>,
      { wrapper }
    );

    expect(screen.queryByText('Test Modal')).not.toBeInTheDocument();
  });
});

describe('Form Component', () => {
  it('renders form fields', () => {
    const fields: FormField[] = [
      { name: 'name', label: '名称', type: 'text', required: true },
      { name: 'status', label: '状态', type: 'select', options: [
        { label: '活跃', value: 'active' },
        { label: '停用', value: 'inactive' },
      ]},
    ];

    render(
      <Form fields={fields} onSubmit={() => {}} submitLabel="提交" />,
      { wrapper }
    );

    expect(screen.getByText('名称')).toBeInTheDocument();
    expect(screen.getByText('状态')).toBeInTheDocument();
    expect(screen.getByText('提交')).toBeInTheDocument();
  });
});
