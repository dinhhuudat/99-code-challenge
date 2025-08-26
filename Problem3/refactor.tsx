import React, { useMemo } from 'react';

// NOTE: From my experience 
const blockchainVarians = ['Osmosis','Ethereum','Arbitrum','Zilliqa','Neo'] as const

type BlockchainTypes = (typeof blockchainVarians)[number]

// NOTE: define the priority of each blockchain
enum EBlockchainPriority {
  Osmosis = 100,
  Ethereum = 50,
  Arbitrum = 30,
  Zilliqa = 20,
  Neo = 20,
  Default = -99,
}

interface WalletBalance {
  currency: string;
  amount: number;
  blockchain: BlockchainTypes;
}

interface FormattedWalletBalance extends WalletBalance {
  formatted: string;
}

// NOTE: AI
interface BoxProps {
  children?: React.ReactNode;
  className?: string;
}


interface Props extends BoxProps {
  // Add specific props if needed
}

interface WalletRowProps {
  amount: number;
  usdValue: number;
  formattedAmount: string;
}

// Mock hooks - replace with actual implementations
const useWalletBalances = (): WalletBalance[] => {
  // Mock implementation
  return [];
};

const usePrices = (): Record<string, number> => {
  // Mock implementation
  return {};
};

// Mock component - replace with actual implementation
const WalletRow: React.FC<WalletRowProps> = ({  usdValue, formattedAmount }) => {
  return (
    <div>
      Amount: {formattedAmount}, USD: ${usdValue.toFixed(2)}
    </div>
  );
};



const WalletPage: React.FC<Props> = (props: Props) => {
  const { children, ...rest } = props;
  const balances = useWalletBalances();
  const prices = usePrices();

  // NOTE: for priority
  const getPriority = (blockchain: BlockchainTypes): number => {
    const prioritySetting:Record<BlockchainTypes,EBlockchainPriority>={
      Osmosis: EBlockchainPriority.Osmosis,
      Ethereum: EBlockchainPriority.Ethereum,
      Arbitrum: EBlockchainPriority.Arbitrum,
      Zilliqa: EBlockchainPriority.Zilliqa,
      Neo: EBlockchainPriority.Neo
    }
    // NOTE: using ?? incase blockchain has value = 0
    const priority = prioritySetting[blockchain] ?? EBlockchainPriority.Default
    return priority
  };

  // NOTE: sort the balances
  const sortedBalances = useMemo(() => {
    return balances
      ?.filter((balance: WalletBalance) => {
        const balancePriority = getPriority(balance.blockchain);
        return balancePriority > EBlockchainPriority.Default && balance.amount > 0;
      })
      ?.sort((leftBalance: WalletBalance, righBalance: WalletBalance) => {
        const leftPriority = getPriority(leftBalance.blockchain);
        const rightPriority = getPriority(righBalance.blockchain);
        
        if (leftPriority > rightPriority) {
          return -1;
        } else if (rightPriority > leftPriority) {
          return 1;
        }
        return 0; // Equal priorities
      });
  }, [balances]);

  // NOTE: format the balances
  const formattedBalances = useMemo(() => {
    return sortedBalances?.map((balance: WalletBalance): FormattedWalletBalance => ({
      ...balance,
      formatted: balance.amount.toFixed(2)
    }));
  }, [sortedBalances]);

  const rows = useMemo(() => {
    return formattedBalances?.map((balance: FormattedWalletBalance) => {
      const usdValue = prices[balance.currency] * balance.amount;
      return (
        <WalletRow 
          key={balance.currency} // Use unique identifier instead of index
          amount={balance.amount}
          usdValue={usdValue}
          formattedAmount={balance.formatted}
        />
      );
    });
  }, [formattedBalances, prices]);
 

  return (
    <div {...rest}>
      {rows}
    </div>
  );
};

export default WalletPage;