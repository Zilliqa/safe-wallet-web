import { render, screen } from '@/tests/test-utils'
import SunsetBanner from '.'
import * as useChainIdHook from '@/hooks/useChainId'
import * as useChainsHooks from '@/hooks/useChains'

describe('SunsetBanner', () => {
  const mockChain = (chainId: string, hasFeature: boolean) => {
    jest.spyOn(useChainIdHook, 'default').mockReturnValue(chainId)
    jest.spyOn(useChainsHooks, 'useHasFeature').mockReturnValue(hasFeature)
  }

  afterEach(() => {
    jest.restoreAllMocks()
  })

  it.each(['32769', '33101'])('renders the Zilliqa banner with announcement link on chain %s', (chainId) => {
    mockChain(chainId, true)
    render(<SunsetBanner />)

    expect(screen.getByText('Zilliqa Safe support sunsetting')).toBeInTheDocument()
    expect(screen.getByText(/Zilliqa mainnet shuts down on December 18, 2026/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Read the official announcement/ })).toHaveAttribute(
      'href',
      'https://zilliqa.com/migration.html',
    )
  })

  it('does not render when the feature flag is disabled', () => {
    mockChain('32769', false)
    const { container } = render(<SunsetBanner />)

    expect(container).toBeEmptyDOMElement()
  })

  it('does not render for chains without a sunset config', () => {
    mockChain('1', true)
    const { container } = render(<SunsetBanner />)

    expect(container).toBeEmptyDOMElement()
  })

  it('renders a banner without a link when none is configured', () => {
    mockChain('4158', true)
    render(<SunsetBanner />)

    expect(screen.getByText('CrossFi Safe Support Sunsetting')).toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })
})
