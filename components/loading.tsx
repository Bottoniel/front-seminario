import { LoadingOutlined } from '@ant-design/icons';
import { Flex, Spin } from 'antd';

const Loading: React.FC = () => (
  <div className='w-full flex flex-col items-center justify-center '>
    <Flex align="center" gap="middle">
      <Spin indicator={<LoadingOutlined spin />} style={{ color: "white"}} size="default" />
    </Flex>
  </div>
);

export default Loading;
