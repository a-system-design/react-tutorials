// ⑧ 表コンポーネント
// 本番サイトと同じ react-table v6 を使用（列定義 columns と data を渡すだけで並べ替え・ページングが付く）
import React from 'react';
import ReactTable from 'react-table';
import 'react-table/react-table.css';

const columns = [
  { Header: '分野', accessor: '分野', width: 80 },
  { Header: '品目', accessor: '品目', width: 140 },
  { Header: '地域', accessor: '地域', width: 80 },
  { Header: '影響', accessor: '影響' },
  { Header: '時期', accessor: '時期', width: 110 },
  {
    Header: '重要度',
    accessor: '重要度',
    width: 80,
    // Cell で表示をカスタマイズできる
    Cell: (cell) => <span className={'level level-' + cell.value}>{cell.value}</span>
  }
];

export default class ImpactTable extends React.Component {
  render() {
    return (
      <ReactTable
        data={this.props.rows}
        columns={columns}
        defaultPageSize={10}
        className="-striped -highlight"
        previousText="前へ"
        nextText="次へ"
        pageText="ページ"
        ofText="/"
        rowsText="行"
        noDataText="該当するデータがありません"
      />
    );
  }
}
