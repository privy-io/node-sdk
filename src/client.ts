// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import type { RequestInit, RequestInfo, BodyInit } from './internal/builtin-types';
import type { HTTPMethod, PromiseOrValue, MergedRequestInit, FinalizedRequestInit } from './internal/types';
import { uuid4 } from './internal/utils/uuid';
import { validatePositiveInteger, isAbsoluteURL, safeJSON } from './internal/utils/values';
import { sleep } from './internal/utils/sleep';
export type { Logger, LogLevel } from './internal/utils/log';
import { castToError, isAbortError } from './internal/errors';
import type { APIResponseProps } from './internal/parse';
import { getPlatformHeaders } from './internal/detect-platform';
import * as Shims from './internal/shims';
import * as Opts from './internal/request-options';
import { stringifyQuery } from './internal/utils/query';
import { VERSION } from './version';
import * as Errors from './core/error';
import * as Pagination from './core/pagination';
import { AbstractPage, type CursorParams, CursorResponse } from './core/pagination';
import * as Uploads from './core/uploads';
import * as API from './resources/index';
import { APIPromise } from './core/api-promise';
import {
  AccountBalanceParams,
  AccountBalanceResponse,
  AccountDisplayName,
  AccountResponse,
  AccountWallet,
  AccountWalletChainType,
  AccountWalletConfigurationItem,
  AccountWalletIDs,
  AccountWalletsConfiguration,
  Accounts,
  AccountsDashboardListResponse,
  AccountsListResponse,
  AssetAccountWithBalance,
  BalanceAsset,
  BalanceAssetByChain,
  BalanceResponse,
  ChainTestnetMode,
  CreateAccountFromWalletIDsInput,
  CreateAccountFromWalletsConfigurationInput,
  CreateAccountInput,
  UpdateAccountFromWalletIDsInput,
  UpdateAccountFromWalletsConfigurationInput,
  UpdateAccountInput,
} from './resources/accounts';
import { Actions, ListActions } from './resources/actions';
import {
  Aggregation,
  AggregationGroupBy,
  AggregationInput,
  AggregationMethod,
  AggregationMetric,
  AggregationWindow,
  Aggregations,
  RollingAggregationWindow,
} from './resources/aggregations';
import { Analytics, AnalyticsEventInput } from './resources/analytics';
import {
  CardIssuingBankAgreement,
  CardIssuingBankInfo,
  CardIssuingCancellationReason,
  CardIssuingCardResponse,
  CardIssuingCardStatus,
  CardIssuingCardholder,
  CardIssuingCardsResponse,
  CardIssuingConfig,
  CardIssuingConfigQueryParams,
  CardIssuingConfigResponse,
  CardIssuingCreateCardInput,
  CardIssuingCustomerBankTermsRequiredResponse,
  CardIssuingCustomerConsentsRequestBody,
  CardIssuingCustomerElectronicDisclosureRequiredResponse,
  CardIssuingCustomerErrorResponse,
  CardIssuingCustomerInput,
  CardIssuingCustomerKYCRequiredResponse,
  CardIssuingCustomerNotCreatedResponse,
  CardIssuingCustomerPendingResponse,
  CardIssuingCustomerProviderTermsRequiredResponse,
  CardIssuingCustomerReadyResponse,
  CardIssuingCustomerRejectedResponse,
  CardIssuingCustomerRejectionReason,
  CardIssuingCustomerResponse,
  CardIssuingCustomerUnderReviewResponse,
  CardIssuingDispute,
  CardIssuingDisputeStatus,
  CardIssuingEphemeralKey,
  CardIssuingEphemeralKeyRequestBody,
  CardIssuingEphemeralKeyResponse,
  CardIssuingErc4626VaultFundingSource,
  CardIssuingErc4626VaultProvider,
  CardIssuingFundingSource,
  CardIssuingListCardsInput,
  CardIssuingListTransactionsInput,
  CardIssuingMerchant,
  CardIssuingPinUpdate,
  CardIssuingReplaceCardRequestBody,
  CardIssuingReplacementReason,
  CardIssuingStatementQueryParams,
  CardIssuingTempoEarnVaultFundingSource,
  CardIssuingTransactionResponse,
  CardIssuingTransactionStatus,
  CardIssuingTransactionsResponse,
  CardIssuingUpdateCardInput,
  CardIssuingWalletFundingSource,
  Cards,
} from './resources/cards';
import {
  AuthenticateJwtInput,
  AuthenticateMode,
  AuthenticateModeOption,
  AuthenticateSiweInput,
  AuthenticateSiwsInput,
  BridgeBrlFiatVirtualAccountDepositInstructions,
  BridgeDestinationAsset,
  BridgeEurFiatVirtualAccountDepositInstructions,
  BridgeFiatVirtualAccountDepositInstructions,
  BridgeFiatVirtualAccountDestination,
  BridgeFiatVirtualAccountRequest,
  BridgeFiatVirtualAccountResponse,
  BridgeFiatVirtualAccountSource,
  BridgeGbpFiatVirtualAccountDepositInstructions,
  BridgeMxnFiatVirtualAccountDepositInstructions,
  BridgeOnrampProvider,
  BridgeSandboxFiatVirtualAccountRequest,
  BridgeSandboxFiatVirtualAccountResponse,
  BridgeSourceAsset,
  BridgeUsdFiatVirtualAccountDepositInstructions,
  BridgeUsdFiatVirtualAccountDepositPaymentRail,
  ClientAuth,
  CustomJwtAuthenticateRequestBody,
  CustomJwtLinkRequestBody,
  CustomOAuthProviderID,
  DeviceVerifyAction,
  DeviceVerifyRequestBody,
  DeviceVerifyResponse,
  ExternalOAuthProviderID,
  FarcasterAuthenticateInput,
  FarcasterAuthenticateRequestBody,
  FarcasterConnectInitResponse,
  FarcasterConnectInitResponseBody,
  FarcasterConnectStatusCompletedResponse,
  FarcasterConnectStatusCompletedResponseBody,
  FarcasterConnectStatusPendingResponse,
  FarcasterConnectStatusPendingResponseBody,
  FarcasterInitInput,
  FarcasterInitRequestBody,
  FarcasterLinkInput,
  FarcasterLinkRequestBody,
  FarcasterSignerApproved,
  FarcasterSignerInitPendingApproval,
  FarcasterSignerInitRequestBody,
  FarcasterSignerInitResponseBody,
  FarcasterSignerRevoked,
  FarcasterSignerStatusPendingApproval,
  FarcasterSignerStatusResponseBody,
  FarcasterUnlinkInput,
  FarcasterUnlinkRequestBody,
  FarcasterV2AuthenticateInput,
  FarcasterV2AuthenticateRequestBody,
  FarcasterV2InitInput,
  FarcasterV2InitRequestBody,
  FarcasterV2InitResponse,
  FarcasterV2InitResponseBody,
  FiatVirtualAccountRequest,
  FiatVirtualAccountResponse,
  GuestAuthenticateRequestBody,
  LinkJwtInput,
  MfaEmailEnrollRequestBody,
  MfaEmailInitEnrollInput,
  MfaEmailInitRequestBody,
  MfaEmailInitVerifyInput,
  MfaEmailVerifyRequestBody,
  MfaEnrollResponseBody,
  MfaPasskeyEnrollmentRequestBody,
  MfaPasskeyInitRequestBody,
  MfaPasskeyInitResponseBody,
  MfaPasskeyVerifyRequestBody,
  MfaSMSEnrollRequestBody,
  MfaSMSInitEnrollInput,
  MfaSMSInitRequestBody,
  MfaSMSInitVerifyInput,
  MfaSMSVerifyRequestBody,
  MfaTotpInitResponseBody,
  MfaTotpInput,
  MfaVerifyResponseBody,
  OAuthAuthenticateRequestBody,
  OAuthAuthorizationCodeRequestBody,
  OAuthCodeType,
  OAuthInitRequestBody,
  OAuthInitResponseBody,
  OAuthLinkRequestBody,
  OAuthLinkResponseBody,
  OAuthProviderID,
  OAuthTokenAuthorizationCodeRequestBody,
  OAuthTokenDeviceCodePendingError,
  OAuthTokenDeviceCodePendingErrorCode,
  OAuthTokenDeviceCodeRequestBody,
  OAuthTokenGrantType,
  OAuthTokenRefreshTokenRequestBody,
  OAuthTokenRequestBody,
  OAuthTokenSuccessResponse,
  OAuthTransferNativeSDKRequestBody,
  OAuthTransferRequestBody,
  OAuthTransferUserInfo,
  OAuthTransferUserInfoMeta,
  OAuthTransferWebSDKRequestBody,
  OAuthUnlinkRequestBody,
  OAuthVerifyRequestBody,
  OAuthVerifyResponseBody,
  OnrampProvider,
  OptionalRefreshTokenInput,
  PasskeyAssertionResponse,
  PasskeyAttestationResponse,
  PasskeyAuthenticateInput,
  PasskeyAuthenticatorEnrollmentOptions,
  PasskeyAuthenticatorEnrollmentResponse,
  PasskeyAuthenticatorSelection,
  PasskeyAuthenticatorVerifyOptions,
  PasskeyAuthenticatorVerifyResponse,
  PasskeyClientExtensionResults,
  PasskeyCredPropsResult,
  PasskeyCredentialDescriptor,
  PasskeyEnrollmentExtensions,
  PasskeyInitInput,
  PasskeyLinkInput,
  PasskeyPubKeyCredParam,
  PasskeyRegisterInput,
  PasskeyRelyingParty,
  PasskeyUser,
  PasskeyVerifyExtensions,
  PasswordlessAuthenticateRequestBody,
  PasswordlessInitRequestBody,
  PasswordlessLinkRequestBody,
  PasswordlessSMSAuthenticateRequestBody,
  PasswordlessSMSInitRequestBody,
  PasswordlessSMSLinkRequestBody,
  PasswordlessSMSTransferRequestBody,
  PasswordlessSMSUnlinkRequestBody,
  PasswordlessSMSUpdateRequestBody,
  PasswordlessTransferRequestBody,
  PasswordlessUnlinkRequestBody,
  PasswordlessUpdateRequestBody,
  PrivyOAuthProviderID,
  ResponsePasskeyInitAuthenticate,
  ResponsePasskeyInitLink,
  ResponsePasskeyInitRegister,
  SiweAddressInput,
  SiweAuthenticateRequestBody,
  SiweInitInput,
  SiweInitRequestBody,
  SiweInitResponseBody,
  SiweInput,
  SiweLinkRequestBody,
  SiweLinkSmartWalletRequestBody,
  SiweNonce,
  SiweUnlinkRequestBody,
  SiwsAddressInput,
  SiwsAuthenticateRequestBody,
  SiwsInitInput,
  SiwsInitRequestBody,
  SiwsInitResponseBody,
  SiwsInput,
  SiwsLinkRequestBody,
  SiwsMessageType,
  SiwsNonce,
  SiwsUnlinkRequestBody,
  SmartWalletSiweInput,
  TelegramAuthResult,
  TelegramAuthenticateInput,
  TelegramAuthenticateRequestBody,
  TelegramLinkRequestBody,
  TelegramUnlinkInput,
  TelegramUnlinkRequestBody,
  TelegramWebAppData,
  TransferFarcasterInput,
  TransferSiweInput,
  TransferSiwsInput,
  TransferTelegramInput,
  UnlinkPasskeyInput,
} from './resources/client-auth';
import { CrossApp, CrossAppConnection, CrossAppConnectionsResponse } from './resources/cross-app';
import {
  AlchemyPaymasterContext,
  EmbeddedWalletCreationInput,
  EmbeddedWallets,
  ICloudClientType,
  OAuthAuthenticateRecoveryResponse,
  OAuthCallbackICloudExpoInput,
  OAuthInitICloudRecoveryInput,
  OAuthInitRecoveryInput,
  RecoveryConfigurationICloudInput,
  RecoveryConfigurationICloudResponse,
  RecoveryKeyMaterialInput,
  RecoveryKeyMaterialResponse,
  RecoveryType,
  SmartWalletConfiguration,
  SmartWalletConfigurationDisabled,
  SmartWalletConfigurationEnabled,
  SmartWalletConfigurationInput,
  SmartWalletConfigurationInputEnabled,
  SmartWalletNetworkConfiguration,
  SmartWalletNetworkConfigurationInput,
  SmartWalletType,
  WalletCreationAdditionalSignerItem,
  WalletCreationInput,
} from './resources/embedded-wallets';
import {
  BridgeCreateExternalFiatAccountRequestBody,
  BridgeCreateFiatDepositAccountRequestBody,
  BridgeExternalFiatAccount,
  BridgeFiatDepositAccount,
  BridgeOrganizationExternalFiatAccount,
  CreateExternalFiatAccountRequestBody,
  CreateFiatDepositAccountRequestBody,
  CreateFiatDepositAccountSource,
  CreatePayoutRequestBody,
  DepositTravelRule,
  DeveloperFeePercent,
  ExternalFiatAccount,
  ExternalFiatAccountAddress,
  ExternalFiatAccountBusinessOwner,
  ExternalFiatAccountClabeData,
  ExternalFiatAccountData,
  ExternalFiatAccountGBData,
  ExternalFiatAccountIbanData,
  ExternalFiatAccountIndividualOwner,
  ExternalFiatAccountOwner,
  ExternalFiatAccountPaymentRails,
  ExternalFiatAccountPixData,
  ExternalFiatAccountResponse,
  ExternalFiatAccountSwiftCategory,
  ExternalFiatAccountSwiftData,
  ExternalFiatAccountSwiftPurposeOfFunds,
  ExternalFiatAccountUsData,
  Fiat,
  FiatCurrency,
  FiatDepositAccount,
  FiatDepositAccountDestination,
  FiatDepositAccountResponse,
  FiatDepositAccountSource,
  FiatDepositAccountStatus,
  FiatDepositInstructions,
  FiatPaymentRail,
  KYBAccountPurpose,
  KYBAssociatedPerson,
  KYBBusinessDocument,
  KYBBusinessType,
  KYBDocumentPurpose,
  KYBEstimatedAnnualRevenue,
  KYBHighRiskActivity,
  KYBIndividualDocument,
  KYBIndividualDocumentPurpose,
  KYBLinksRequestBody,
  KYBPlaceOfBirth,
  KYBPubliclyTradedListing,
  KYBRegulatedActivity,
  KYBSourceOfFunds,
  KYBStatusListResponse,
  KYBStatusResponse,
  KYBSubmitData,
  KYBSubmitRequestBody,
  KYBTosRequestBody,
  KYCLinkCollect,
  KYCLinksRequestBody,
  KYCStatusListResponse,
  KYCStatusResponse,
  KYCSubmitData,
  KYCSubmitRequestBody,
  KyxCapabilities,
  KyxCapabilityStatus,
  KyxEndorsement,
  KyxEndorsementName,
  KyxEndorsementStatus,
  KyxEnvironment,
  KyxProvider,
  KyxProviderStatus,
  KyxScreen,
  KyxScreenResult,
  KyxTosRequestBody,
  KyxTosResponse,
  KyxTosStatus,
  KyxTosStatusDetail,
  KyxVerificationStatus,
  KyxVerificationStatusDetail,
  ListExternalFiatAccountsResponse,
  ListFiatDepositAccountsResponse,
  ListOrganizationExternalFiatAccountsResponse,
  OfframpDepositInstructions,
  OfframpResponse,
  OnrampAsset,
  OnrampChain,
  OnrampDepositInstructions,
  OnrampKYCResponse,
  OnrampKYCStatus,
  OnrampResponse,
  OnrampTransferStatus,
  OrganizationExternalFiatAccount,
  OrganizationExternalFiatAccountResponse,
  PayoutDestination,
  PayoutPaymentRail,
  PayoutSource,
  PayoutTravelRule,
  TravelRuleBusinessCounterparty,
  TravelRuleCounterparty,
  TravelRuleIndividualCounterparty,
  TravelRuleSelfCounterparty,
  VerificationAddress,
  VerificationDocument,
} from './resources/fiat';
import {
  CoinbaseBlockchain,
  CoinbaseEthereumAsset,
  CoinbaseOnRampEthereumAddress,
  CoinbaseOnRampInitEthereumInput,
  CoinbaseOnRampInitInput,
  CoinbaseOnRampInitResponse,
  CoinbaseOnRampInitSolanaInput,
  CoinbaseOnRampSolanaAddress,
  CoinbaseOnRampStatus,
  CoinbaseOnRampStatusResponse,
  CoinbaseSolanaAsset,
  Funding,
  MoonpayCurrencyCode,
  MoonpayFiatOnRampEthereumConfig,
  MoonpayFiatOnRampEthereumInput,
  MoonpayFiatOnRampSolanaConfig,
  MoonpayFiatOnRampSolanaInput,
  MoonpayOnRampSandboxConfig,
  MoonpayOnRampSignInput,
  MoonpayOnRampSignResponse,
  MoonpayPaymentMethod,
  MoonpaySolanaCurrencyCode,
  MoonpayUiConfig,
  MoonpayUiTheme,
} from './resources/funding';
import {
  BaseActionResult,
  BaseIntentResponse,
  ConditionSetDeleteIntentResponse,
  ConditionSetIntentDeleteRequestBody,
  ConditionSetIntentDeleteRequestDetails,
  ConditionSetIntentResponse,
  ConditionSetItemDeleteIntentResponse,
  ConditionSetItemIntentCreateRequestDetails,
  ConditionSetItemIntentDeleteRequestBody,
  ConditionSetItemIntentDeleteRequestDetails,
  ConditionSetItemIntentPatchRequestDetails,
  ConditionSetItemIntentRequestDetails,
  ConditionSetItemIntentResponse,
  ConditionSetItemIntentUpdateRequestDetails,
  ConditionSetItemMutateIntentResponse,
  ConditionSetItemUpdateIntentResponse,
  IntentAuthorization,
  IntentAuthorizationKeyMember,
  IntentAuthorizationKeyQuorum,
  IntentAuthorizationKeyQuorumMember,
  IntentAuthorizationMember,
  IntentAuthorizationUserMember,
  IntentAuthorizeInput,
  IntentAuthorizeParams,
  IntentCreateConditionSetItemsParams,
  IntentCreatePolicyRuleParams,
  IntentCreationHeaders,
  IntentDeleteConditionSetItemParams,
  IntentDeleteConditionSetParams,
  IntentDeleteKeyQuorumParams,
  IntentDeletePolicyParams,
  IntentDeletePolicyRuleParams,
  IntentListParams,
  IntentRawSignParams,
  IntentResponse,
  IntentResponsesCursor,
  IntentRpcParams,
  IntentStatus,
  IntentTransferParams,
  IntentType,
  IntentUpdateConditionSetItemParams,
  IntentUpdateConditionSetItemsParams,
  IntentUpdateKeyQuorumParams,
  IntentUpdatePolicyParams,
  IntentUpdatePolicyRuleParams,
  IntentUpdateWalletParams,
  Intents,
  KeyQuorumDeleteIntentResponse,
  KeyQuorumIntentDeleteRequestBody,
  KeyQuorumIntentDeleteRequestDetails,
  KeyQuorumIntentRequestDetails,
  KeyQuorumIntentRequestDetailsUnion,
  KeyQuorumIntentResponse,
  KeyQuorumUpdateIntentResponse,
  PolicyDeleteIntentResponse,
  PolicyIntentDeleteRequestBody,
  PolicyIntentDeleteRequestDetails,
  PolicyIntentRequestDetails,
  PolicyIntentRequestDetailsUnion,
  PolicyIntentResponse,
  PolicyUpdateIntentResponse,
  RawSignIntentRequestDetails,
  RawSignIntentResponse,
  RpcIntentRequestDetails,
  RpcIntentResponse,
  RuleDeleteIntentResponse,
  RuleIntentCreateRequestDetails,
  RuleIntentDeleteRequestBody,
  RuleIntentDeleteRequestDetails,
  RuleIntentRequestDetails,
  RuleIntentResponse,
  RuleIntentUpdateRequestDetails,
  RuleMutateIntentResponse,
  TransferIntentRequestDetails,
  TransferIntentResponse,
  WalletIntentResponse,
} from './resources/intents';
import {
  AuthorizationKey,
  KeyQuoraCursor,
  KeyQuorum,
  KeyQuorumAuthorizationHeaders,
  KeyQuorumCreateParams,
  KeyQuorumCreateRequestBody,
  KeyQuorumDeleteParams,
  KeyQuorumListParams,
  KeyQuorumUpdateParams,
  KeyQuorumUpdateRequestBody,
  KeyQuorums,
  KeyQuorumsResponse,
} from './resources/key-quorums';
import {
  KrakenEmbed,
  KrakenEmbedAssetSortOption,
  KrakenEmbedCancelCustomOrderInput,
  KrakenEmbedCancelCustomOrderPath,
  KrakenEmbedCancelCustomOrderResponse,
  KrakenEmbedCancelCustomOrderResult,
  KrakenEmbedCountryCode,
  KrakenEmbedCreateCustomOrderInput,
  KrakenEmbedCreateCustomOrderResponse,
  KrakenEmbedCreateCustomOrderResult,
  KrakenEmbedCurrentDayPnl,
  KrakenEmbedCustomOrder,
  KrakenEmbedCustomOrderAction,
  KrakenEmbedCustomOrderAmount,
  KrakenEmbedCustomOrderOccurrence,
  KrakenEmbedCustomOrderOccurrenceExecutedAction,
  KrakenEmbedCustomOrderOccurrenceStatus,
  KrakenEmbedCustomOrderOccurrenceTrigger,
  KrakenEmbedCustomOrderOccurrenceTriggerType,
  KrakenEmbedCustomOrderQuoteAsset,
  KrakenEmbedCustomOrderStatus,
  KrakenEmbedCustomOrderStatusValue,
  KrakenEmbedCustomOrderTrigger,
  KrakenEmbedCustomOrderTriggerCondition,
  KrakenEmbedEarnAmount,
  KrakenEmbedEarnAprEstimate,
  KrakenEmbedEarnAsset,
  KrakenEmbedEarnUserAllocation,
  KrakenEmbedFullName,
  KrakenEmbedGetAssetListQueryParamsSchema,
  KrakenEmbedGetCustomOrderHistoryQueryParams,
  KrakenEmbedGetCustomOrderHistoryResponse,
  KrakenEmbedGetCustomOrderHistoryResult,
  KrakenEmbedGetCustomOrderQueryParams,
  KrakenEmbedGetCustomOrderResponse,
  KrakenEmbedGetCustomOrderResult,
  KrakenEmbedGetEarnAssetsKrakenResponse,
  KrakenEmbedGetEarnAssetsQueryParams,
  KrakenEmbedGetEarnAssetsResponse,
  KrakenEmbedGetEarnAssetsResult,
  KrakenEmbedGetEarnSummaryKrakenResponse,
  KrakenEmbedGetEarnSummaryQueryParams,
  KrakenEmbedGetEarnSummaryResponse,
  KrakenEmbedGetEarnSummaryResult,
  KrakenEmbedGetPortfolioDetailsQueryParamsSchema,
  KrakenEmbedGetPortfolioSummaryQueryParams,
  KrakenEmbedGetPortfolioSummaryResponse,
  KrakenEmbedGetPortfolioSummaryResult,
  KrakenEmbedGetPortfolioTransactionsQueryParamsSchema,
  KrakenEmbedGetQuoteQueryParams,
  KrakenEmbedIdentityDocumentType,
  KrakenEmbedIncludeCurrentDayPnlQueryParam,
  KrakenEmbedListCustomOrdersQueryParams,
  KrakenEmbedListCustomOrdersResponse,
  KrakenEmbedListCustomOrdersResult,
  KrakenEmbedPortfolioSummaryPayload,
  KrakenEmbedPortfolioTransactionRefID,
  KrakenEmbedPortfolioTransactionRefIDType,
  KrakenEmbedQuoteType,
  KrakenEmbedResidence,
  KrakenEmbedResidenceDocumentType,
  KrakenEmbedSortingOrder,
  KrakenEmbedStartAddressMetadata,
  KrakenEmbedStartAddressVerificationURLInput,
  KrakenEmbedStartIdentityInfo,
  KrakenEmbedStartIdentityMetadata,
  KrakenEmbedStartIdentityVerificationURLInput,
  KrakenEmbedStartLivenessVerificationURLInput,
  KrakenEmbedStartVerificationDebug,
  KrakenEmbedStartVerificationURLInput,
  KrakenEmbedStartVerificationURLResponse,
  KrakenEmbedStartVerificationURLResult,
  KrakenEmbedToggleAutoEarnKrakenResponse,
  KrakenEmbedToggleAutoEarnQueryParams,
  KrakenEmbedToggleAutoEarnResponse,
  KrakenEmbedTransactionStatus,
  KrakenEmbedTransactionType,
  KrakenEmbedUpcomingReward,
} from './resources/kraken-embed';
import {
  DeviceAuthorizationResponse,
  OAuth,
  OAuthGrant,
  OAuthGrantListResponse,
  OAuthGrantRevokeResponse,
} from './resources/oauth';
import {
  BridgeFiatCustomerResponse,
  BridgeFiatRejectionReason,
  BridgeSandboxFiatCustomerResponse,
  Caip2ChainID,
  CreateLinkAuthIntentInput,
  CreateLinkAuthIntentResponse,
  CreateOrUpdateFiatCustomerRequestInput,
  CreateStripeOnrampSessionInput,
  CreateStripeOnrampSessionResponse,
  ExchangeStripeTokensInput,
  ExchangeStripeTokensResponse,
  FiatAmount,
  FiatCurrencyCode,
  FiatCustomerResponse,
  FiatOnrampDestination,
  FiatOnrampEnvironment,
  FiatOnrampProvider,
  FiatOnrampProviderError,
  FiatOnrampQuote,
  FiatOnrampSource,
  FiatOnrampStripeSDKSessionResponse,
  FiatOnrampTransactionStatus,
  FiatOnrampURLSessionResponse,
  GetFiatCustomerRequestInput,
  GetFiatOnrampQuotesInput,
  GetFiatOnrampQuotesResponse,
  GetFiatOnrampTransactionStatusInput,
  GetFiatOnrampTransactionStatusResponse,
  GetFiatOnrampURLInput,
  GetFiatOnrampURLResponse,
  GetStripeCryptoCustomerResponse,
  GetStripeOnrampTransactionLimitsQueryParams,
  GetStripeOnrampTransactionLimitsResponse,
  LinkAuthIntentCreated,
  LinkAuthIntentNoAccount,
  ListStripeConsumerWalletsResponse,
  ListStripePaymentTokensResponse,
  OnrampSessionParams,
  OnrampSessionTransactionDetails,
  Onramps,
  RefreshStripeQuoteResponse,
  StripeConsumerWallet,
  StripeCryptoCustomerActive,
  StripeCryptoCustomerExpired,
  StripeCryptoCustomerNone,
  StripeKYCRegion,
  StripeKYCTier,
  StripeOnrampCheckoutResponse,
  StripeOnrampSessionStatus,
  StripeOnrampTransactionLimit,
  StripePaymentToken,
  StripeTransactionDetails,
  StripeVerification,
} from './resources/onramps';
import {
  BitcoinAddress,
  BitcoinCaip2,
  Bps,
  CurrencyAmount,
  EvmAddress,
  EvmCaip2,
  EvmChecksumAddress,
  HyperliquidTokenAddress,
  IntegrationEnvironment,
  KeyQuorumID,
  OrchestrationProvider,
  OwnerIDInput,
  OwnerInput,
  OwnerInputPublicKey,
  OwnerInputUser,
  P256PublicKey,
  PolicyID,
  Shared,
  SolanaAddress,
  SolanaCaip2,
  StellarAddress,
  SuccessResponse,
  TokenIdentifier,
  TronAddress,
  TronCaip2,
  TronHexAddress,
} from './resources/shared';
import {
  SwapDestination,
  SwapQuoteDestination,
  SwapQuoteRequestBody,
  SwapQuoteResponse,
  SwapRequestBody,
  SwapSource,
  Swaps,
} from './resources/swaps';
import {
  BlockchainTransactionStatus,
  Transaction,
  TransactionList,
  TransactionScanningAssetDiff,
  TransactionScanningAssetInfo,
  TransactionScanningAssetValue,
  TransactionScanningCalldata,
  TransactionScanningExposure,
  TransactionScanningMetadata,
  TransactionScanningParams,
  TransactionScanningRequestBody,
  TransactionScanningResponseBody,
  TransactionScanningRpcRequest,
  TransactionScanningSimulationErrorResult,
  TransactionScanningSimulationResult,
  TransactionScanningSimulationSuccessResult,
  TransactionScanningValidationErrorResult,
  TransactionScanningValidationResult,
  TransactionScanningValidationSuccessResult,
  Transactions,
} from './resources/transactions';
import {
  AutomationActionConfig,
  AutomationActionConfigInput,
  AutomationAssetFilter,
  AutomationAssetFilterAll,
  AutomationAssetFilterExclude,
  AutomationAssetFilterInclude,
  AutomationAssetFilterInput,
  AutomationAssetFilterInputExclude,
  AutomationAssetFilterInputInclude,
  AutomationAssetSpec,
  AutomationAssetSpecInput,
  AutomationConfig,
  AutomationConfigInput,
  AutomationDepositTriggerConfig,
  AutomationDepositTriggerConfigInput,
  AutomationDestinationAsset,
  AutomationDestinationAssetInput,
  AutomationEarnDepositActionConfig,
  AutomationEarnDepositActionConfigInput,
  AutomationSwapActionConfig,
  AutomationSwapActionConfigInput,
  AutomationTriggerConfig,
  AutomationTriggerConfigInput,
  CreateAutomationRequestBody,
  SwapAttachmentParams,
  UpdateAutomationRequestBody,
  WalletAutomationCreateParams,
  WalletAutomationExecutionListResponse,
  WalletAutomationExecutionResponse,
  WalletAutomationExecutionResponsesCursor,
  WalletAutomationExecutionStatus,
  WalletAutomationListExecutionsParams,
  WalletAutomationListParams,
  WalletAutomationListResponse,
  WalletAutomationReindexAssetResult,
  WalletAutomationReindexAssetStatus,
  WalletAutomationReindexCaip2,
  WalletAutomationReindexParams,
  WalletAutomationReindexRequestBody,
  WalletAutomationReindexResponse,
  WalletAutomationResponse,
  WalletAutomationResponsesCursor,
  WalletAutomationStatus,
  WalletAutomationSuccessResponse,
  WalletAutomationUpdateParams,
  WalletAutomations,
} from './resources/wallet-automations';
import {
  BlockInfo,
  BridgeCryptoDepositMetadata,
  BridgeCryptoTransferMetadata,
  BridgeFiatDepositMetadata,
  BridgeFiatTransferMetadata,
  BridgeMetadata,
  BridgeRefundMetadata,
  BridgeStaticMemoDepositMetadata,
  BridgeTransferRefundMetadata,
  DepositCompletedData,
  DepositCompletedDestination,
  DepositFailedData,
  DepositMetadata,
  DepositStartedData,
  DepositStartedDestination,
  DepositStartedSource,
  FiatDepositCurrency,
  FundsDepositedWebhookPayload,
  FundsWithdrawnWebhookPayload,
  IntentAuthorizedWebhookPayload,
  IntentCreatedWebhookPayload,
  IntentExecutedWebhookPayload,
  IntentFailedWebhookPayload,
  IntentRejectedWebhookPayload,
  KrakenEmbedCustomOrderCancelledWebhookPayload,
  KrakenEmbedCustomOrderExecutedWebhookPayload,
  KrakenEmbedCustomOrderExecutionFailedWebhookPayload,
  KrakenEmbedQuoteCancelledWebhookPayload,
  KrakenEmbedQuoteExecutedWebhookPayload,
  KrakenEmbedQuoteExecutionFailedWebhookPayload,
  KrakenEmbedUserClosedWebhookPayload,
  KrakenEmbedUserDisabledWebhookPayload,
  KrakenEmbedUserVerifiedWebhookPayload,
  MfaDisabledWebhookPayload,
  MfaEnabledWebhookPayload,
  OrganizationKYBUpdatedData,
  OrganizationKYBUpdatedKYBData,
  OrganizationKYBUpdatedTosData,
  OrganizationKYBUpdatedWebhookEvent,
  PrivateKeyExportWebhookPayload,
  RefundDetails,
  RefundMetadata,
  RelayRefundDetails,
  SeedPhraseExportWebhookPayload,
  TmmfWalletUpdatedWebhookPayload,
  TransactionBroadcastedWebhookPayload,
  TransactionConfirmedWebhookPayload,
  TransactionExecutionRevertedWebhookPayload,
  TransactionFailedWebhookPayload,
  TransactionProviderErrorWebhookPayload,
  TransactionReplacedWebhookPayload,
  TransactionStillPendingWebhookPayload,
  UnsafeUnwrapWebhookEvent,
  UsageAtaDepositRecordedWebhookPayload,
  UsageGasSponsorshipRecordedWebhookPayload,
  UsageSourceType,
  UsageSwapProviderFeeRecordedWebhookPayload,
  UserAuthenticatedWebhookPayload,
  UserCreatedWebhookPayload,
  UserDeletedWebhookPayload,
  UserKYCUpdatedData,
  UserKYCUpdatedKYCData,
  UserKYCUpdatedTosData,
  UserKYCUpdatedWebhookEvent,
  UserLinkedAccountWebhookPayload,
  UserOperationCompletedWebhookPayload,
  UserReference,
  UserTransferredAccountWebhookPayload,
  UserUnlinkedAccountWebhookPayload,
  UserUpdatedAccountWebhookPayload,
  UserWalletCreatedWebhookPayload,
  WalletActionEarnDepositCreatedWebhookPayload,
  WalletActionEarnDepositFailedWebhookPayload,
  WalletActionEarnDepositRejectedWebhookPayload,
  WalletActionEarnDepositSucceededWebhookPayload,
  WalletActionEarnFeeCollectCreatedWebhookPayload,
  WalletActionEarnFeeCollectFailedWebhookPayload,
  WalletActionEarnFeeCollectRejectedWebhookPayload,
  WalletActionEarnFeeCollectSucceededWebhookPayload,
  WalletActionEarnIncentiveClaimCreatedWebhookPayload,
  WalletActionEarnIncentiveClaimFailedWebhookPayload,
  WalletActionEarnIncentiveClaimRejectedWebhookPayload,
  WalletActionEarnIncentiveClaimSucceededWebhookPayload,
  WalletActionEarnWithdrawCreatedWebhookPayload,
  WalletActionEarnWithdrawFailedWebhookPayload,
  WalletActionEarnWithdrawRejectedWebhookPayload,
  WalletActionEarnWithdrawSucceededWebhookPayload,
  WalletActionPayoutCreatedWebhookPayload,
  WalletActionPayoutFailedWebhookPayload,
  WalletActionPayoutRejectedWebhookPayload,
  WalletActionPayoutSucceededWebhookPayload,
  WalletActionSwapCreatedWebhookPayload,
  WalletActionSwapFailedWebhookPayload,
  WalletActionSwapRejectedWebhookPayload,
  WalletActionSwapSucceededWebhookPayload,
  WalletActionTmmfDepositCreatedWebhookPayload,
  WalletActionTmmfDepositFailedWebhookPayload,
  WalletActionTmmfDepositRejectedWebhookPayload,
  WalletActionTmmfDepositSucceededWebhookPayload,
  WalletActionTmmfWithdrawCreatedWebhookPayload,
  WalletActionTmmfWithdrawFailedWebhookPayload,
  WalletActionTmmfWithdrawRejectedWebhookPayload,
  WalletActionTmmfWithdrawSucceededWebhookPayload,
  WalletActionTransferCreatedWebhookPayload,
  WalletActionTransferFailedWebhookPayload,
  WalletActionTransferRejectedWebhookPayload,
  WalletActionTransferSucceededWebhookPayload,
  WalletArchivedWebhookPayload,
  WalletAutomationSubmittedWebhookPayload,
  WalletDepositAccountDepositCompletedWebhookEvent,
  WalletDepositAccountDepositFailedWebhookEvent,
  WalletDepositAccountDepositStartedWebhookEvent,
  WalletFundsAsset,
  WalletFundsBtknAsset,
  WalletFundsErc20Asset,
  WalletFundsNativeTokenAsset,
  WalletFundsSacAsset,
  WalletFundsSplAsset,
  WalletFundsTrc20Asset,
  WalletRecoveredWebhookPayload,
  WalletRecoverySetupMethod,
  WalletRecoverySetupWebhookPayload,
  WalletRestoredWebhookPayload,
  WebhookPayload,
  Webhooks,
  YieldClaimConfirmedWebhookPayload,
  YieldClaimReward,
  YieldDepositConfirmedWebhookPayload,
  YieldWithdrawConfirmedWebhookPayload,
} from './resources/webhooks';
import {
  EthereumVaultDetailsInput,
  EthereumVaultDetailsResponse,
  EthereumVaultPosition,
  EthereumVaultResponse,
  EthereumYieldClaimIDInput,
  EthereumYieldClaimInput,
  EthereumYieldClaimResponse,
  EthereumYieldClaimReward,
  EthereumYieldDepositInput,
  EthereumYieldPositionResponse,
  EthereumYieldPositionsInput,
  EthereumYieldProvider,
  EthereumYieldSweepIDInput,
  EthereumYieldSweepResponse,
  EthereumYieldSweepStatus,
  EthereumYieldSweepType,
  EthereumYieldWithdrawInput,
  EvmCaip2ChainID,
  VaultAsset,
  Yield,
} from './resources/yield';
import {
  AllowlistDeletionResponse,
  AllowlistEntry,
  AppAllowlistConfig,
  AppCustomOAuthProvider,
  AppGetGasSpendParams,
  AppResponse,
  Apps,
  Caip2,
  CaptchaProvider,
  Currency,
  CurrencyAsset,
  DenylistEmailDomainInput,
  DenylistEmailInput,
  DenylistEntry,
  DenylistEntryCreateRequestBody,
  DenylistEntryDeleteRequestBody,
  DenylistEthereumAddressInput,
  DenylistListResponse,
  DenylistPhoneInput,
  DenylistRuleType,
  DenylistSolanaAddressInput,
  EmailDomain,
  EmailDomainInviteInput,
  EmailInviteInput,
  EmbeddedWalletChainConfig,
  EmbeddedWalletConfigSchema,
  EmbeddedWalletCreateOnLogin,
  EmbeddedWalletInputSchema,
  EmbeddedWalletMode,
  FundingConfigResponseSchema,
  FundingMethodEnum,
  FundingOption,
  GasSpendCurrency,
  GasSpendRequestBody,
  GasSpendResponseBody,
  MfaMethod,
  PhoneInviteInput,
  TelegramAuthConfigSchema,
  TestAccount,
  TestAccountsResponse,
  TransactionMfaEnforcementMode,
  UserInviteInput,
  UserOwnedRecoveryOption,
  WalletInviteInput,
} from './resources/apps/apps';
import {
  Organization,
  OrganizationCreateParams,
  OrganizationCreateRequestBody,
  OrganizationDefaultWalletConfigurations,
  OrganizationDefaultWalletConfigurationsUpdate,
  OrganizationListParams,
  OrganizationUpdateParams,
  OrganizationUpdateRequestBody,
  OrganizationWalletConfiguration,
  Organizations,
  OrganizationsCursor,
  OrganizationsListResponse,
} from './resources/organizations/organizations';
import {
  AbiParameter,
  AbiSchema,
  ActionRequestBodyCondition,
  AggregationCondition,
  ConditionOperator,
  ConditionSet,
  ConditionSetAuthorizationHeaders,
  ConditionSetItem,
  ConditionSetItemRequestParams,
  ConditionSetItemValueInput,
  ConditionSetItems,
  ConditionSetItemsRequestBody,
  ConditionSetItemsResponse,
  ConditionSetRequestBody,
  ConditionSetRequestParams,
  ConditionValue,
  Ethereum7702AuthorizationCondition,
  EthereumCalldataCondition,
  EthereumTransactionCondition,
  EthereumTransactionConditionField,
  EthereumTypedDataDomainCondition,
  EthereumTypedDataDomainConditionField,
  EthereumTypedDataMessageCondition,
  MessageSigningCondition,
  MessageSigningField,
  Policies,
  PoliciesResponse,
  Policy,
  PolicyAction,
  PolicyAuthorizationHeaders,
  PolicyCondition,
  PolicyCreateParams,
  PolicyCreateRuleParams,
  PolicyDeleteParams,
  PolicyDeleteRuleParams,
  PolicyGetRuleParams,
  PolicyListItem,
  PolicyListItemsCursor,
  PolicyListParams,
  PolicyMethod,
  PolicyRequestBody,
  PolicyRuleRequestBody,
  PolicyRuleRequestParams,
  PolicyRuleResponse,
  PolicyUpdateParams,
  PolicyUpdateRuleParams,
  SolanaIdl,
  SolanaInstructionDataCondition,
  SolanaProgramInstructionCondition,
  SolanaSystemProgramInstructionCondition,
  SolanaSystemProgramInstructionConditionField,
  SolanaTokenProgramInstructionCondition,
  SolanaTokenProgramInstructionConditionField,
  SuiTransactionCommandCondition,
  SuiTransactionCommandOperator,
  SuiTransferObjectsCommandCondition,
  SuiTransferObjectsCommandField,
  SystemCondition,
  TempoTransactionCondition,
  TempoTransactionConditionField,
  TronCalldataCondition,
  TronTransactionCondition,
  TronTransactionConditionField,
  TypedDataInput,
  UpdateConditionSetItemRequestBody,
  UpdateConditionSetRequestBody,
  XrplTransactionCondition,
  XrplTransactionConditionField,
} from './resources/policies/policies';
import {
  AuthenticatedUser,
  ClientSessionUpdateAction,
  CrossAppEmbeddedWallet,
  CrossAppSmartWallet,
  CustomMetadata,
  EmailMfaMethod,
  EmbeddedWalletRecoveryMethod,
  LinkedAccount,
  LinkedAccountAppleInput,
  LinkedAccountAppleOAuth,
  LinkedAccountAuthorizationKey,
  LinkedAccountBaseWallet,
  LinkedAccountBaseWalletType,
  LinkedAccountBitcoinSegwitEmbeddedWallet,
  LinkedAccountBitcoinTaprootEmbeddedWallet,
  LinkedAccountCrossApp,
  LinkedAccountCurveSigningEmbeddedWallet,
  LinkedAccountCustomJwt,
  LinkedAccountCustomJwtInput,
  LinkedAccountCustomOAuth,
  LinkedAccountDiscordInput,
  LinkedAccountDiscordOAuth,
  LinkedAccountEmail,
  LinkedAccountEmailInput,
  LinkedAccountEmbeddedWallet,
  LinkedAccountEmbeddedWalletWithID,
  LinkedAccountEthereum,
  LinkedAccountEthereumEmbeddedWallet,
  LinkedAccountFarcaster,
  LinkedAccountFarcasterInput,
  LinkedAccountGitHubInput,
  LinkedAccountGitHubOAuth,
  LinkedAccountGoogleInput,
  LinkedAccountGoogleOAuth,
  LinkedAccountInput,
  LinkedAccountInstagramInput,
  LinkedAccountInstagramOAuth,
  LinkedAccountLineInput,
  LinkedAccountLineOAuth,
  LinkedAccountLinkedInInput,
  LinkedAccountLinkedInOAuth,
  LinkedAccountPasskey,
  LinkedAccountPasskeyCredentialDeviceType,
  LinkedAccountPasskeyInput,
  LinkedAccountPhone,
  LinkedAccountPhoneInput,
  LinkedAccountSmartWallet,
  LinkedAccountSolana,
  LinkedAccountSolanaEmbeddedWallet,
  LinkedAccountSpotifyInput,
  LinkedAccountSpotifyOAuth,
  LinkedAccountTelegram,
  LinkedAccountTelegramInput,
  LinkedAccountTiktokInput,
  LinkedAccountTiktokOAuth,
  LinkedAccountTwitchInput,
  LinkedAccountTwitchOAuth,
  LinkedAccountTwitterInput,
  LinkedAccountTwitterOAuth,
  LinkedAccountType,
  LinkedAccountWalletInput,
  LinkedMfaMethod,
  OAuthTokens,
  PasskeyMfaMethod,
  PatchUsersCustomMetadata,
  SMSMfaMethod,
  TotpMfaMethod,
  User,
  UserBatchCreateInput,
  UserCreateParams,
  UserGetByCustomAuthIDParams,
  UserGetByDiscordUsernameParams,
  UserGetByEmailAddressParams,
  UserGetByFarcasterIDParams,
  UserGetByGitHubUsernameParams,
  UserGetByPhoneNumberParams,
  UserGetBySmartWalletAddressParams,
  UserGetByTelegramUserIDParams,
  UserGetByTelegramUsernameParams,
  UserGetByTwitterSubjectParams,
  UserGetByTwitterUsernameParams,
  UserGetByWalletAddressParams,
  UserListParams,
  UserPregenerateWalletsParams,
  UserSearchParams,
  UserSetCustomMetadataParams,
  UserUnlinkLinkedAccountParams,
  UserWithIdentityToken,
  Users,
  UsersCursor,
} from './resources/users/users';
import {
  AccessListEntry,
  AdditionalSignerInput,
  AdditionalSignerItemInput,
  Address,
  AdvancedSwapPlatformFee,
  AdvancedSwapRequestBody,
  AdvancedSwapResponse,
  AmountType,
  AptosBcsHex,
  AptosRpcInput,
  AptosRpcResponse,
  AptosSignTransactionRpcInput,
  AptosSignTransactionRpcInputParams,
  AptosSignTransactionRpcResponse,
  AptosSignTransactionRpcResponseData,
  AptosSignedTransactionBcsHex,
  AttachWalletAutomationRequestBody,
  AttachedWalletAutomation,
  AuthorizationKeyDashboardResponse,
  AuthorizationKeyResponse,
  AuthorizationKeyRole,
  CreateCryptoDepositAccountRequestBody,
  CreateCryptoDepositAccountResponse,
  CreateCryptoDepositAccountWithConfigRequestBody,
  CreateCryptoDepositAccountWithRouteRequestBody,
  CryptoDepositAccountCaip2,
  CryptoDepositAccountChain,
  CryptoDepositAccountConfigResponse,
  CryptoDepositAccountConfigSearchResponse,
  CryptoDepositAccountSearchCurrency,
  CryptoDepositAccountSourceChain,
  CryptoDepositAccountSourceCurrency,
  CryptoDepositAddressRoute,
  CryptoDepositAddressStrategy,
  CryptoDepositAsset,
  CryptoDepositAssetFilter,
  CryptoDepositAssetFilterAll,
  CryptoDepositAssetFilterExclude,
  CryptoDepositAssetFilterInclude,
  CurveSigningChainType,
  CurveType,
  CustodialWallet,
  CustodialWalletChain,
  CustodialWalletChainType,
  CustodialWalletCreateInput,
  CustodialWalletProvider,
  CustomTokenTransferSource,
  DepositAccountCryptoQuoteAmount,
  DepositAccountCryptoQuoteAsset,
  DepositAccountCryptoQuoteRequestBody,
  DepositAccountCryptoQuoteResponse,
  DerivationInput,
  DetachWalletAutomationRequestBody,
  DeveloperFee,
  EncryptedAuthorizationKey,
  EncryptedBoundAuthenticateResponse,
  EncryptedWalletAuthenticateResponse,
  EntityID,
  EthereumPersonalSignRpcInput,
  EthereumPersonalSignRpcInputParams,
  EthereumPersonalSignRpcResponse,
  EthereumPersonalSignRpcResponseData,
  EthereumRpcInput,
  EthereumRpcResponse,
  EthereumSecp256k1SignRpcInput,
  EthereumSecp256k1SignRpcInputParams,
  EthereumSecp256k1SignRpcResponse,
  EthereumSecp256k1SignRpcResponseData,
  EthereumSendCallsCall,
  EthereumSendCallsRpcInput,
  EthereumSendCallsRpcInputParams,
  EthereumSendCallsRpcResponse,
  EthereumSendCallsRpcResponseData,
  EthereumSendTransactionRpcInput,
  EthereumSendTransactionRpcInputParams,
  EthereumSendTransactionRpcResponse,
  EthereumSendTransactionRpcResponseData,
  EthereumSign7702Authorization,
  EthereumSign7702AuthorizationRpcInput,
  EthereumSign7702AuthorizationRpcInputParams,
  EthereumSign7702AuthorizationRpcResponse,
  EthereumSign7702AuthorizationRpcResponseData,
  EthereumSignTransactionRpcInput,
  EthereumSignTransactionRpcInputParams,
  EthereumSignTransactionRpcResponse,
  EthereumSignTransactionRpcResponseData,
  EthereumSignTypedDataRpcInput,
  EthereumSignTypedDataRpcInputParams,
  EthereumSignTypedDataRpcResponse,
  EthereumSignTypedDataRpcResponseData,
  EthereumSignUserOperationRpcInput,
  EthereumSignUserOperationRpcInputParams,
  EthereumSignUserOperationRpcResponse,
  EthereumSignUserOperationRpcResponseData,
  EthereumTypedDataInput,
  ExportPrivateKeyRpcInput,
  ExportPrivateKeyRpcResponse,
  ExportSeedPhraseRpcInput,
  ExportSeedPhraseRpcResponse,
  ExportType,
  ExtendedChainType,
  FeeConfiguration,
  FeeLineItem,
  FirstClassChainType,
  Gas,
  GetByWalletAddressRequestBody,
  GetCryptoDepositAccountNextOrderResponse,
  GetCryptoDepositAccountOrderResponse,
  HDInitInput,
  HDPath,
  HDSubmitInput,
  Hex,
  HpkeAeadAlgorithm,
  HpkeEncryption,
  HpkeImportConfig,
  IntentBinding,
  ListCryptoDepositAccountsResponse,
  NamedTokenTransferSource,
  NearRpcRequestBody,
  NearRpcResponse,
  NearSignTransactionRpcRequestBody,
  NearSignTransactionRpcRequestBodyParams,
  NearSignTransactionRpcResponse,
  NearSignTransactionRpcResponseData,
  NearSignedTransactionBorshBase64,
  NearUnsignedTransactionBorshBase64,
  OutputWithPreviousTransactionData,
  PolicyInput,
  PrivateKeyExportInput,
  PrivateKeyExportResponse,
  PrivateKeyInitInput,
  PrivateKeySubmitInput,
  PrivyFee,
  Quantity,
  RawBoundAuthenticateResponse,
  RawSignBytesEncoding,
  RawSignBytesHashFunction,
  RawSignBytesParams,
  RawSignHashParams,
  RawSignInput,
  RawSignInputParams,
  RawSignResponse,
  RawSignResponseData,
  RawWalletAuthenticateResponse,
  RecipientPublicKey,
  RelayerFee,
  RpcSponsorAsset,
  RpcSponsorOptions,
  SeedPhraseExportInput,
  SeedPhraseExportResponse,
  SignatureOptions,
  SignatureType,
  SigningAlgorithm,
  SolanaRpcInput,
  SolanaRpcResponse,
  SolanaSignAndSendTransactionRpcInput,
  SolanaSignAndSendTransactionRpcInputParams,
  SolanaSignAndSendTransactionRpcResponse,
  SolanaSignAndSendTransactionRpcResponseData,
  SolanaSignMessageRpcInput,
  SolanaSignMessageRpcInputParams,
  SolanaSignMessageRpcResponse,
  SolanaSignMessageRpcResponseData,
  SolanaSignTransactionRpcInput,
  SolanaSignTransactionRpcInputParams,
  SolanaSignTransactionRpcResponse,
  SolanaSignTransactionRpcResponseData,
  SolanaWalletDerivationStrategy,
  SparkBalance,
  SparkClaimStaticDepositRpcInput,
  SparkClaimStaticDepositRpcInputParams,
  SparkClaimStaticDepositRpcResponse,
  SparkClaimStaticDepositRpcResponseData,
  SparkCoopExitFeeQuote,
  SparkCoopExitRequest,
  SparkCreateLightningInvoiceRpcInput,
  SparkCreateLightningInvoiceRpcInputParams,
  SparkCreateLightningInvoiceRpcResponse,
  SparkCurrencyAmount,
  SparkExitSpeed,
  SparkGetBalanceRpcInput,
  SparkGetBalanceRpcResponse,
  SparkGetClaimStaticDepositQuoteRpcInput,
  SparkGetClaimStaticDepositQuoteRpcInputParams,
  SparkGetClaimStaticDepositQuoteRpcResponse,
  SparkGetClaimStaticDepositQuoteRpcResponseData,
  SparkGetStaticDepositAddressRpcInput,
  SparkGetStaticDepositAddressRpcResponse,
  SparkGetStaticDepositAddressRpcResponseData,
  SparkGetWithdrawalFeeQuoteRpcInput,
  SparkGetWithdrawalFeeQuoteRpcInputParams,
  SparkGetWithdrawalFeeQuoteRpcResponse,
  SparkLightningFee,
  SparkLightningReceiveRequest,
  SparkLightningSendRequest,
  SparkNetwork,
  SparkOutputSelectionStrategy,
  SparkPayLightningInvoiceRpcInput,
  SparkPayLightningInvoiceRpcInputParams,
  SparkPayLightningInvoiceRpcResponse,
  SparkRpcInput,
  SparkRpcResponse,
  SparkSignMessageWithIdentityKeyRpcInput,
  SparkSignMessageWithIdentityKeyRpcInputParams,
  SparkSignMessageWithIdentityKeyRpcResponse,
  SparkSignMessageWithIdentityKeyRpcResponseData,
  SparkSigningKeyshare,
  SparkTokenBalance,
  SparkTransfer,
  SparkTransferLeaf,
  SparkTransferRpcInput,
  SparkTransferRpcInputParams,
  SparkTransferRpcResponse,
  SparkTransferTokensRpcInput,
  SparkTransferTokensRpcInputParams,
  SparkTransferTokensRpcResponse,
  SparkTransferTokensRpcResponseData,
  SparkUserTokenMetadata,
  SparkWalletLeaf,
  SparkWithdrawRpcInput,
  SparkWithdrawRpcInputParams,
  SparkWithdrawRpcResponse,
  SuiCommandName,
  SwapSubmissionStatus,
  TempoAaAuthorization,
  TempoCall,
  TempoFeePayerSignature,
  TokenOutput,
  TokenTransferDestination,
  TokenTransferSource,
  TotalFeeConfigurationBps,
  TransactionChainNameInput,
  TransactionDetail,
  TransactionTokenAddressInput,
  TransferCustodyOptions,
  TransferInitiation,
  TransferInitiationAttestations,
  TransferInitiationChannel,
  TransferInitiationSubchannel,
  TransferQuoteRequestBody,
  TransferQuoteResponse,
  TransferReceivedTransactionDetail,
  TransferRequestBody,
  TransferScaAttestation,
  TransferScaAuthFactor,
  TransferScaAuthFactorCategory,
  TransferScaOutcome,
  TransferSentTransactionDetail,
  TronContract,
  TronRawDataForSend,
  TronRawDataForSign,
  TronRpcInput,
  TronRpcResponse,
  TronSendTransactionRpcInput,
  TronSendTransactionRpcInputParams,
  TronSendTransactionRpcResponse,
  TronSendTransactionRpcResponseData,
  TronSignTransactionRpcInput,
  TronSignTransactionRpcInputParams,
  TronSignTransactionRpcResponse,
  TronSignTransactionRpcResponseData,
  TronTransferContract,
  TronTriggerSmartContract,
  TypedDataDomainInputParams,
  TypedDataTypeFieldInput,
  TypedDataTypesInputParams,
  UnsignedEthereumTransaction,
  UnsignedStandardEthereumTransaction,
  UnsignedTempoTransaction,
  UserOperationInput,
  UserSigningKeyBinding,
  Wallet,
  WalletAPIRegisterAuthorizationKeyInput,
  WalletAPIRevokeAuthorizationKeyInput,
  WalletActionNonce,
  WalletAdditionalSigner,
  WalletAdditionalSignerItem,
  WalletAsset,
  WalletAssetChainNameInput,
  WalletAssignEntityParams,
  WalletAttachAutomationsParams,
  WalletAuthenticateBoundEncryptedRequestBody,
  WalletAuthenticateBoundRequestBody,
  WalletAuthenticateBoundUnencryptedRequestBody,
  WalletAuthenticateIntentsResponse,
  WalletAuthenticateRequestBody,
  WalletAuthenticateWithJwtParams,
  WalletAuthenticateWithJwtResponse,
  WalletAuthorizationHeaders,
  WalletAutomationAttachmentListResponse,
  WalletAutomationAttachmentResponse,
  WalletBatchCreateInput,
  WalletBatchCreateResponse,
  WalletBatchCreateResult,
  WalletBatchItemInput,
  WalletChainType,
  WalletCreateBatchParams,
  WalletCreateParams,
  WalletCreateWalletsWithRecoveryParams,
  WalletCreateWalletsWithRecoveryResponse,
  WalletCustodian,
  WalletDetachAutomationsParams,
  WalletEntity,
  WalletEntityAssignmentRequestBody,
  WalletEntityAssignmentResponse,
  WalletEntityType,
  WalletEntropyType,
  WalletEthereumAsset,
  WalletExportParams,
  WalletExportRequestBody,
  WalletExportResponseBody,
  WalletGetParams,
  WalletGetWalletByAddressParams,
  WalletImportInitResponse,
  WalletImportSupportedChains,
  WalletImportSupportedEntropyTypes,
  WalletInitImportParams,
  WalletInitImportResponse,
  WalletListParams,
  WalletRawSignParams,
  WalletRevokeResponse,
  WalletRpcParams,
  WalletRpcRequestBody,
  WalletRpcResponse,
  WalletSolanaAsset,
  WalletSubmitImportParams,
  WalletTransferParams,
  WalletTronAsset,
  WalletUpdateParams,
  WalletUpdateRequestBody,
  Wallets,
  WalletsCursor,
  XrplRpcInput,
  XrplRpcResponse,
  XrplSignTransactionRpcInput,
  XrplSignTransactionRpcInputParams,
  XrplSignTransactionRpcResponse,
  XrplSignTransactionRpcResponseData,
} from './resources/wallets/wallets';
import { type Fetch } from './internal/builtin-types';
import { isRunningInBrowser } from './internal/detect-platform';
import { HeadersLike, NullableHeaders, buildHeaders } from './internal/headers';
import { FinalRequestOptions, RequestOptions } from './internal/request-options';
import { toBase64 } from './internal/utils/base64';
import { readEnv } from './internal/utils/env';
import {
  type LogLevel,
  type Logger,
  formatRequestDetails,
  loggerFor,
  parseLogLevel,
} from './internal/utils/log';
import { isEmptyObj } from './internal/utils/values';

const environments = {
  production: 'https://api.privy.io',
  staging: 'https://api.staging.privy.io',
};
type Environment = keyof typeof environments;

export interface ClientOptions {
  /**
   * App secret authentication.
   */
  appID?: string | undefined;

  /**
   * App secret authentication.
   */
  appSecret?: string | undefined;

  /**
   * Specifies the environment to use for the API.
   *
   * Each environment maps to a different base URL:
   * - `production` corresponds to `https://api.privy.io`
   * - `staging` corresponds to `https://api.staging.privy.io`
   */
  environment?: Environment | undefined;

  /**
   * Override the default base URL for the API, e.g., "https://api.example.com/v2/"
   *
   * Defaults to process.env['PRIVY_API_BASE_URL'].
   */
  baseURL?: string | null | undefined;

  /**
   * The maximum amount of time (in milliseconds) that the client should wait for a response
   * from the server before timing out a single request.
   *
   * Note that request timeouts are retried by default, so in a worst-case scenario you may wait
   * much longer than this timeout before the promise succeeds or fails.
   *
   * @unit milliseconds
   */
  timeout?: number | undefined;
  /**
   * Additional `RequestInit` options to be passed to `fetch` calls.
   * Properties will be overridden by per-request `fetchOptions`.
   */
  fetchOptions?: MergedRequestInit | undefined;

  /**
   * Specify a custom `fetch` function implementation.
   *
   * If not provided, we expect that `fetch` is defined globally.
   */
  fetch?: Fetch | undefined;

  /**
   * The maximum number of times that the client will retry a request in case of a
   * temporary failure, like a network error or a 5XX error from the server.
   *
   * @default 2
   */
  maxRetries?: number | undefined;

  /**
   * Default headers to include with every request to the API.
   *
   * These can be removed in individual requests by explicitly setting the
   * header to `null` in request options.
   */
  defaultHeaders?: HeadersLike | undefined;

  /**
   * Default query parameters to include with every request to the API.
   *
   * These can be removed in individual requests by explicitly setting the
   * param to `undefined` in request options.
   */
  defaultQuery?: Record<string, string | undefined> | undefined;

  /**
   * Set the log level.
   *
   * Defaults to process.env['PRIVY_API_LOG'] or 'warn' if it isn't set.
   */
  logLevel?: LogLevel | undefined;

  /**
   * Set the logger.
   *
   * Defaults to globalThis.console.
   */
  logger?: Logger | undefined;
}

/**
 * API Client for interfacing with the Privy API API.
 */
export class PrivyAPI {
  appID: string;
  appSecret: string;

  baseURL: string;
  maxRetries: number;
  timeout: number;
  logger: Logger;
  logLevel: LogLevel | undefined;
  fetchOptions: MergedRequestInit | undefined;

  private fetch: Fetch;
  #encoder: Opts.RequestEncoder;
  protected idempotencyHeader?: string;
  private _options: ClientOptions;

  /**
   * API Client for interfacing with the Privy API API.
   *
   * @param {string | undefined} [opts.appID=process.env['PRIVY_APP_ID'] ?? undefined]
   * @param {string | undefined} [opts.appSecret=process.env['PRIVY_APP_SECRET'] ?? undefined]
   * @param {Environment} [opts.environment=production] - Specifies the environment URL to use for the API.
   * @param {string} [opts.baseURL=process.env['PRIVY_API_BASE_URL'] ?? https://api.privy.io] - Override the default base URL for the API.
   * @param {number} [opts.timeout=1 minute] - The maximum amount of time (in milliseconds) the client will wait for a response before timing out.
   * @param {MergedRequestInit} [opts.fetchOptions] - Additional `RequestInit` options to be passed to `fetch` calls.
   * @param {Fetch} [opts.fetch] - Specify a custom `fetch` function implementation.
   * @param {number} [opts.maxRetries=2] - The maximum number of times the client will retry a request.
   * @param {HeadersLike} opts.defaultHeaders - Default headers to include with every request to the API.
   * @param {Record<string, string | undefined>} opts.defaultQuery - Default query parameters to include with every request to the API.
   */
  constructor({
    baseURL = readEnv('PRIVY_API_BASE_URL'),
    appID = readEnv('PRIVY_APP_ID'),
    appSecret = readEnv('PRIVY_APP_SECRET'),
    ...opts
  }: ClientOptions = {}) {
    if (appID === undefined) {
      throw new Errors.PrivyAPIError(
        "The PRIVY_APP_ID environment variable is missing or empty; either provide it, or instantiate the PrivyAPI client with an appID option, like new PrivyAPI({ appID: 'My App ID' }).",
      );
    }
    if (appSecret === undefined) {
      throw new Errors.PrivyAPIError(
        "The PRIVY_APP_SECRET environment variable is missing or empty; either provide it, or instantiate the PrivyAPI client with an appSecret option, like new PrivyAPI({ appSecret: 'My App Secret' }).",
      );
    }

    const options: ClientOptions = {
      appID,
      appSecret,
      ...opts,
      baseURL,
      environment: opts.environment ?? 'production',
    };

    if (isRunningInBrowser()) {
      throw new Errors.PrivyAPIError(
        "It looks like you're running in a browser-like environment, which is disabled to protect your secret API credentials from attackers. If you have a strong business need for client-side use of this API, please open a GitHub issue with your use-case and security mitigations.",
      );
    }

    if (baseURL && opts.environment) {
      throw new Errors.PrivyAPIError(
        'Ambiguous URL; The `baseURL` option (or PRIVY_API_BASE_URL env var) and the `environment` option are given. If you want to use the environment you must pass baseURL: null',
      );
    }

    this.baseURL = options.baseURL || environments[options.environment || 'production'];
    this.timeout = options.timeout ?? PrivyAPI.DEFAULT_TIMEOUT /* 1 minute */;
    this.logger = options.logger ?? console;
    const defaultLogLevel = 'warn';
    // Set default logLevel early so that we can log a warning in parseLogLevel.
    this.logLevel = defaultLogLevel;
    this.logLevel =
      parseLogLevel(options.logLevel, 'ClientOptions.logLevel', this) ??
      parseLogLevel(readEnv('PRIVY_API_LOG'), "process.env['PRIVY_API_LOG']", this) ??
      defaultLogLevel;
    this.fetchOptions = options.fetchOptions;
    this.maxRetries = options.maxRetries ?? 2;
    this.fetch = options.fetch ?? Shims.getDefaultFetch();
    this.#encoder = Opts.FallbackEncoder;

    const customHeadersEnv = readEnv('PRIVY_API_CUSTOM_HEADERS');
    if (customHeadersEnv) {
      const parsed: Record<string, string> = {};
      for (const line of customHeadersEnv.split('\n')) {
        const colon = line.indexOf(':');
        if (colon >= 0) {
          parsed[line.substring(0, colon).trim()] = line.substring(colon + 1).trim();
        }
      }
      options.defaultHeaders = { ...parsed, ...options.defaultHeaders };
    }

    this._options = options;

    this.appID = appID;
    this.appSecret = appSecret;
  }

  /**
   * Create a new client instance re-using the same options given to the current client with optional overriding.
   */
  withOptions(options: Partial<ClientOptions>): this {
    const client = new (this.constructor as any as new (props: ClientOptions) => typeof this)({
      ...this._options,
      environment: options.environment ? options.environment : undefined,
      baseURL: options.environment ? undefined : this.baseURL,
      maxRetries: this.maxRetries,
      timeout: this.timeout,
      logger: this.logger,
      logLevel: this.logLevel,
      fetch: this.fetch,
      fetchOptions: this.fetchOptions,
      appID: this.appID,
      appSecret: this.appSecret,
      ...options,
    });
    return client;
  }

  /**
   * Check whether the base URL is set to its default.
   */
  #baseURLOverridden(): boolean {
    return this.baseURL !== environments[this._options.environment || 'production'];
  }

  protected defaultQuery(): Record<string, string | undefined> | undefined {
    return this._options.defaultQuery;
  }

  protected validateHeaders({ values, nulls }: NullableHeaders) {
    return;
  }

  protected async authHeaders(opts: FinalRequestOptions): Promise<NullableHeaders | undefined> {
    if (!this.appID) {
      return undefined;
    }

    if (!this.appSecret) {
      return undefined;
    }

    const credentials = `${this.appID}:${this.appSecret}`;
    const Authorization = `Basic ${toBase64(credentials)}`;
    return buildHeaders([{ Authorization }]);
  }

  protected stringifyQuery(query: object | Record<string, unknown>): string {
    return stringifyQuery(query);
  }

  private getUserAgent(): string {
    return `${this.constructor.name}/JS ${VERSION}`;
  }

  protected defaultIdempotencyKey(): string {
    return `stainless-node-retry-${uuid4()}`;
  }

  protected makeStatusError(
    status: number,
    error: Object,
    message: string | undefined,
    headers: Headers,
  ): Errors.APIError {
    return Errors.APIError.generate(status, error, message, headers);
  }

  buildURL(
    path: string,
    query: Record<string, unknown> | null | undefined,
    defaultBaseURL?: string | undefined,
  ): string {
    const baseURL = (!this.#baseURLOverridden() && defaultBaseURL) || this.baseURL;
    const url =
      isAbsoluteURL(path) ?
        new URL(path)
      : new URL(baseURL + (baseURL.endsWith('/') && path.startsWith('/') ? path.slice(1) : path));

    const defaultQuery = this.defaultQuery();
    const pathQuery = Object.fromEntries(url.searchParams);
    if (!isEmptyObj(defaultQuery) || !isEmptyObj(pathQuery)) {
      query = { ...pathQuery, ...defaultQuery, ...query };
    }

    if (typeof query === 'object' && query && !Array.isArray(query)) {
      url.search = this.stringifyQuery(query);
    }

    return url.toString();
  }

  /**
   * Used as a callback for mutating the given `FinalRequestOptions` object.
   */
  protected async prepareOptions(options: FinalRequestOptions): Promise<void> {}

  /**
   * Used as a callback for mutating the given `RequestInit` object.
   *
   * This is useful for cases where you want to add certain headers based off of
   * the request properties, e.g. `method` or `url`.
   */
  protected async prepareRequest(
    request: RequestInit,
    { url, options }: { url: string; options: FinalRequestOptions },
  ): Promise<void> {}

  get<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('get', path, opts);
  }

  post<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('post', path, opts);
  }

  patch<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('patch', path, opts);
  }

  put<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('put', path, opts);
  }

  delete<Rsp>(path: string, opts?: PromiseOrValue<RequestOptions>): APIPromise<Rsp> {
    return this.methodRequest('delete', path, opts);
  }

  private methodRequest<Rsp>(
    method: HTTPMethod,
    path: string,
    opts?: PromiseOrValue<RequestOptions>,
  ): APIPromise<Rsp> {
    return this.request(
      Promise.resolve(opts).then((opts) => {
        return { method, path, ...opts };
      }),
    );
  }

  request<Rsp>(
    options: PromiseOrValue<FinalRequestOptions>,
    remainingRetries: number | null = null,
  ): APIPromise<Rsp> {
    return new APIPromise(this, this.makeRequest(options, remainingRetries, undefined));
  }

  private async makeRequest(
    optionsInput: PromiseOrValue<FinalRequestOptions>,
    retriesRemaining: number | null,
    retryOfRequestLogID: string | undefined,
  ): Promise<APIResponseProps> {
    const options = await optionsInput;
    const maxRetries = options.maxRetries ?? this.maxRetries;
    if (retriesRemaining == null) {
      retriesRemaining = maxRetries;
    }

    await this.prepareOptions(options);

    const { req, url, timeout } = await this.buildRequest(options, {
      retryCount: maxRetries - retriesRemaining,
    });

    await this.prepareRequest(req, { url, options });

    /** Not an API request ID, just for correlating local log entries. */
    const requestLogID = 'log_' + ((Math.random() * (1 << 24)) | 0).toString(16).padStart(6, '0');
    const retryLogStr = retryOfRequestLogID === undefined ? '' : `, retryOf: ${retryOfRequestLogID}`;
    const startTime = Date.now();

    loggerFor(this).debug(
      `[${requestLogID}] sending request`,
      formatRequestDetails({
        retryOfRequestLogID,
        method: options.method,
        url,
        options,
        headers: req.headers,
      }),
    );

    if (options.signal?.aborted) {
      throw new Errors.APIUserAbortError();
    }

    const controller = new AbortController();
    const response = await this.fetchWithTimeout(url, req, timeout, controller).catch(castToError);
    const headersTime = Date.now();

    if (response instanceof globalThis.Error) {
      const retryMessage = `retrying, ${retriesRemaining} attempts remaining`;
      if (options.signal?.aborted) {
        throw new Errors.APIUserAbortError();
      }
      // detect native connection timeout errors
      // deno throws "TypeError: error sending request for url (https://example/): client error (Connect): tcp connect error: Operation timed out (os error 60): Operation timed out (os error 60)"
      // undici throws "TypeError: fetch failed" with cause "ConnectTimeoutError: Connect Timeout Error (attempted address: example:443, timeout: 1ms)"
      // others do not provide enough information to distinguish timeouts from other connection errors
      const isTimeout =
        isAbortError(response) ||
        /timed? ?out/i.test(String(response) + ('cause' in response ? String(response.cause) : ''));
      if (retriesRemaining) {
        loggerFor(this).info(
          `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} - ${retryMessage}`,
        );
        loggerFor(this).debug(
          `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} (${retryMessage})`,
          formatRequestDetails({
            retryOfRequestLogID,
            url,
            durationMs: headersTime - startTime,
            message: response.message,
          }),
        );
        return this.retryRequest(options, retriesRemaining, retryOfRequestLogID ?? requestLogID);
      }
      loggerFor(this).info(
        `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} - error; no more retries left`,
      );
      loggerFor(this).debug(
        `[${requestLogID}] connection ${isTimeout ? 'timed out' : 'failed'} (error; no more retries left)`,
        formatRequestDetails({
          retryOfRequestLogID,
          url,
          durationMs: headersTime - startTime,
          message: response.message,
        }),
      );
      if (isTimeout) {
        throw new Errors.APIConnectionTimeoutError();
      }
      throw new Errors.APIConnectionError({ cause: response });
    }

    const responseInfo = `[${requestLogID}${retryLogStr}] ${req.method} ${url} ${
      response.ok ? 'succeeded' : 'failed'
    } with status ${response.status} in ${headersTime - startTime}ms`;

    if (!response.ok) {
      const shouldRetry = await this.shouldRetry(response);
      if (retriesRemaining && shouldRetry) {
        const retryMessage = `retrying, ${retriesRemaining} attempts remaining`;

        // We don't need the body of this response.
        await Shims.CancelReadableStream(response.body);
        loggerFor(this).info(`${responseInfo} - ${retryMessage}`);
        loggerFor(this).debug(
          `[${requestLogID}] response error (${retryMessage})`,
          formatRequestDetails({
            retryOfRequestLogID,
            url: response.url,
            status: response.status,
            headers: response.headers,
            durationMs: headersTime - startTime,
          }),
        );
        return this.retryRequest(
          options,
          retriesRemaining,
          retryOfRequestLogID ?? requestLogID,
          response.headers,
        );
      }

      const retryMessage = shouldRetry ? `error; no more retries left` : `error; not retryable`;

      loggerFor(this).info(`${responseInfo} - ${retryMessage}`);

      const errText = await response.text().catch((err: any) => castToError(err).message);
      const errJSON = safeJSON(errText) as any;
      const errMessage = errJSON ? undefined : errText;

      loggerFor(this).debug(
        `[${requestLogID}] response error (${retryMessage})`,
        formatRequestDetails({
          retryOfRequestLogID,
          url: response.url,
          status: response.status,
          headers: response.headers,
          message: errMessage,
          durationMs: Date.now() - startTime,
        }),
      );

      const err = this.makeStatusError(response.status, errJSON, errMessage, response.headers);
      throw err;
    }

    loggerFor(this).info(responseInfo);
    loggerFor(this).debug(
      `[${requestLogID}] response start`,
      formatRequestDetails({
        retryOfRequestLogID,
        url: response.url,
        status: response.status,
        headers: response.headers,
        durationMs: headersTime - startTime,
      }),
    );

    return { response, options, controller, requestLogID, retryOfRequestLogID, startTime };
  }

  getAPIList<Item, PageClass extends Pagination.AbstractPage<Item> = Pagination.AbstractPage<Item>>(
    path: string,
    Page: new (...args: any[]) => PageClass,
    opts?: PromiseOrValue<RequestOptions>,
  ): Pagination.PagePromise<PageClass, Item> {
    return this.requestAPIList(
      Page,
      opts && 'then' in opts ?
        opts.then((opts) => ({ method: 'get', path, ...opts }))
      : { method: 'get', path, ...opts },
    );
  }

  requestAPIList<
    Item = unknown,
    PageClass extends Pagination.AbstractPage<Item> = Pagination.AbstractPage<Item>,
  >(
    Page: new (...args: ConstructorParameters<typeof Pagination.AbstractPage>) => PageClass,
    options: PromiseOrValue<FinalRequestOptions>,
  ): Pagination.PagePromise<PageClass, Item> {
    const request = this.makeRequest(options, null, undefined);
    return new Pagination.PagePromise<PageClass, Item>(this as any as PrivyAPI, request, Page);
  }

  async fetchWithTimeout(
    url: RequestInfo,
    init: RequestInit | undefined,
    ms: number,
    controller: AbortController,
  ): Promise<Response> {
    const { signal, method, ...options } = init || {};
    const abort = this._makeAbort(controller);
    if (signal) signal.addEventListener('abort', abort, { once: true });

    const timeout = setTimeout(abort, ms);

    const isReadableBody =
      ((globalThis as any).ReadableStream && options.body instanceof (globalThis as any).ReadableStream) ||
      (typeof options.body === 'object' && options.body !== null && Symbol.asyncIterator in options.body);

    const fetchOptions: RequestInit = {
      signal: controller.signal as any,
      ...(isReadableBody ? { duplex: 'half' } : {}),
      method: 'GET',
      ...options,
    };
    if (method) {
      // Custom methods like 'patch' need to be uppercased
      // See https://github.com/nodejs/undici/issues/2294
      fetchOptions.method = method.toUpperCase();
    }

    try {
      // use undefined this binding; fetch errors if bound to something else in browser/cloudflare
      return await this.fetch.call(undefined, url, fetchOptions);
    } finally {
      clearTimeout(timeout);
    }
  }

  private async shouldRetry(response: Response): Promise<boolean> {
    // Note this is not a standard header.
    const shouldRetryHeader = response.headers.get('x-should-retry');

    // If the server explicitly says whether or not to retry, obey.
    if (shouldRetryHeader === 'true') return true;
    if (shouldRetryHeader === 'false') return false;

    // Retry on request timeouts.
    if (response.status === 408) return true;

    // Retry on lock timeouts.
    if (response.status === 409) return true;

    // Retry on rate limits.
    if (response.status === 429) return true;

    // Retry internal errors.
    if (response.status >= 500) return true;

    return false;
  }

  private async retryRequest(
    options: FinalRequestOptions,
    retriesRemaining: number,
    requestLogID: string,
    responseHeaders?: Headers | undefined,
  ): Promise<APIResponseProps> {
    let timeoutMillis: number | undefined;

    // Note the `retry-after-ms` header may not be standard, but is a good idea and we'd like proactive support for it.
    const retryAfterMillisHeader = responseHeaders?.get('retry-after-ms');
    if (retryAfterMillisHeader) {
      const timeoutMs = parseFloat(retryAfterMillisHeader);
      if (!Number.isNaN(timeoutMs)) {
        timeoutMillis = timeoutMs;
      }
    }

    // About the Retry-After header: https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Retry-After
    const retryAfterHeader = responseHeaders?.get('retry-after');
    if (retryAfterHeader && !timeoutMillis) {
      const timeoutSeconds = parseFloat(retryAfterHeader);
      if (!Number.isNaN(timeoutSeconds)) {
        timeoutMillis = timeoutSeconds * 1000;
      } else {
        timeoutMillis = Date.parse(retryAfterHeader) - Date.now();
      }
    }

    // If the standard retry headers aren't set, fall back to X-RateLimit-Reset
    // which is a Unix timestamp (in seconds) indicating when the rate limit resets.
    const rateLimitResetHeader = responseHeaders?.get('x-ratelimit-reset');
    if (rateLimitResetHeader && !timeoutMillis) {
      const resetEpochSeconds = parseFloat(rateLimitResetHeader);
      if (!Number.isNaN(resetEpochSeconds)) {
        timeoutMillis = resetEpochSeconds * 1000 - Date.now();
      }
    }

    // If the API asks us to wait a certain amount of time, just do what it
    // says, but otherwise calculate a default
    if (timeoutMillis === undefined) {
      const maxRetries = options.maxRetries ?? this.maxRetries;
      timeoutMillis = this.calculateDefaultRetryTimeoutMillis(retriesRemaining, maxRetries);
    }
    await sleep(timeoutMillis);

    return this.makeRequest(options, retriesRemaining - 1, requestLogID);
  }

  private calculateDefaultRetryTimeoutMillis(retriesRemaining: number, maxRetries: number): number {
    const initialRetryDelay = 0.5;
    const maxRetryDelay = 8.0;

    const numRetries = maxRetries - retriesRemaining;

    // Apply exponential backoff, but not more than the max.
    const sleepSeconds = Math.min(initialRetryDelay * Math.pow(2, numRetries), maxRetryDelay);

    // Apply some jitter, take up to at most 25 percent of the retry time.
    const jitter = 1 - Math.random() * 0.25;

    return sleepSeconds * jitter * 1000;
  }

  async buildRequest(
    inputOptions: FinalRequestOptions,
    { retryCount = 0 }: { retryCount?: number } = {},
  ): Promise<{ req: FinalizedRequestInit; url: string; timeout: number }> {
    const options = { ...inputOptions };
    const { method, path, query, defaultBaseURL } = options;

    const url = this.buildURL(path!, query as Record<string, unknown>, defaultBaseURL);
    if ('timeout' in options) validatePositiveInteger('timeout', options.timeout);
    options.timeout = options.timeout ?? this.timeout;
    const { bodyHeaders, body } = this.buildBody({ options });
    const reqHeaders = await this.buildHeaders({ options: inputOptions, method, bodyHeaders, retryCount });

    const req: FinalizedRequestInit = {
      method,
      headers: reqHeaders,
      ...(options.signal && { signal: options.signal }),
      ...((globalThis as any).ReadableStream &&
        body instanceof (globalThis as any).ReadableStream && { duplex: 'half' }),
      ...(body && { body }),
      ...((this.fetchOptions as any) ?? {}),
      ...((options.fetchOptions as any) ?? {}),
    };

    return { req, url, timeout: options.timeout };
  }

  private async buildHeaders({
    options,
    method,
    bodyHeaders,
    retryCount,
  }: {
    options: FinalRequestOptions;
    method: HTTPMethod;
    bodyHeaders: HeadersLike;
    retryCount: number;
  }): Promise<Headers> {
    let idempotencyHeaders: HeadersLike = {};
    if (this.idempotencyHeader && method !== 'get') {
      if (!options.idempotencyKey) options.idempotencyKey = this.defaultIdempotencyKey();
      idempotencyHeaders[this.idempotencyHeader] = options.idempotencyKey;
    }

    const headers = buildHeaders([
      idempotencyHeaders,
      {
        Accept: 'application/json',
        'User-Agent': this.getUserAgent(),
        'X-Stainless-Retry-Count': String(retryCount),
        ...(options.timeout ? { 'X-Stainless-Timeout': String(Math.trunc(options.timeout / 1000)) } : {}),
        ...getPlatformHeaders(),
        'privy-app-id': this.appID,
      },
      await this.authHeaders(options),
      this._options.defaultHeaders,
      bodyHeaders,
      options.headers,
    ]);

    this.validateHeaders(headers);

    return headers.values;
  }

  private _makeAbort(controller: AbortController) {
    // note: we can't just inline this method inside `fetchWithTimeout()` because then the closure
    //       would capture all request options, and cause a memory leak.
    return () => controller.abort();
  }

  private buildBody({ options }: { options: FinalRequestOptions }): {
    bodyHeaders: HeadersLike;
    body: BodyInit | undefined;
  } {
    const { body, headers: rawHeaders } = options;
    if (!body) {
      // A resource method always passes a `body` key when its operation defines a
      // request body, even if the caller omitted an optional body param. Keep the
      // content-type for those, and only elide it for operations with no body at
      // all (e.g. GET/DELETE).
      if (body == null && 'body' in options) {
        return this.#encoder({ body, headers: buildHeaders([rawHeaders]) });
      }
      return { bodyHeaders: undefined, body: undefined };
    }
    const headers = buildHeaders([rawHeaders]);
    if (
      // Pass raw type verbatim
      ArrayBuffer.isView(body) ||
      body instanceof ArrayBuffer ||
      body instanceof DataView ||
      (typeof body === 'string' &&
        // Preserve legacy string encoding behavior for now
        headers.values.has('content-type')) ||
      // `Blob` is superset of `File`
      ((globalThis as any).Blob && body instanceof (globalThis as any).Blob) ||
      // `FormData` -> `multipart/form-data`
      body instanceof FormData ||
      // `URLSearchParams` -> `application/x-www-form-urlencoded`
      body instanceof URLSearchParams ||
      // Send chunked stream (each chunk has own `length`)
      ((globalThis as any).ReadableStream && body instanceof (globalThis as any).ReadableStream)
    ) {
      return { bodyHeaders: undefined, body: body as BodyInit };
    } else if (
      typeof body === 'object' &&
      (Symbol.asyncIterator in body ||
        (Symbol.iterator in body && 'next' in body && typeof body.next === 'function'))
    ) {
      return { bodyHeaders: undefined, body: Shims.ReadableStreamFrom(body as AsyncIterable<Uint8Array>) };
    } else if (
      typeof body === 'object' &&
      headers.values.get('content-type') === 'application/x-www-form-urlencoded'
    ) {
      return {
        bodyHeaders: { 'content-type': 'application/x-www-form-urlencoded' },
        body: this.stringifyQuery(body),
      };
    } else {
      return this.#encoder({ body, headers });
    }
  }

  static PrivyAPI = this;
  static DEFAULT_TIMEOUT = 60000; // 1 minute

  static PrivyAPIError = Errors.PrivyAPIError;
  static APIError = Errors.APIError;
  static APIConnectionError = Errors.APIConnectionError;
  static APIConnectionTimeoutError = Errors.APIConnectionTimeoutError;
  static APIUserAbortError = Errors.APIUserAbortError;
  static NotFoundError = Errors.NotFoundError;
  static ConflictError = Errors.ConflictError;
  static RateLimitError = Errors.RateLimitError;
  static BadRequestError = Errors.BadRequestError;
  static AuthenticationError = Errors.AuthenticationError;
  static InternalServerError = Errors.InternalServerError;
  static PermissionDeniedError = Errors.PermissionDeniedError;
  static UnprocessableEntityError = Errors.UnprocessableEntityError;

  static toFile = Uploads.toFile;

  /**
   * Operations related to app settings and allowlist management
   */
  apps: API.Apps = new API.Apps(this);
  cards: API.Cards = new API.Cards(this);
  /**
   * Operations related to authorization intents for wallet actions
   */
  intents: API.Intents = new API.Intents(this);
  /**
   * Operations related to key quorums
   */
  keyQuorums: API.KeyQuorums = new API.KeyQuorums(this);
  /**
   * Operations related to organizations
   */
  organizations: API.Organizations = new API.Organizations(this);
  /**
   * Operations related to policies
   */
  policies: API.Policies = new API.Policies(this);
  /**
   * Operations related to transactions
   */
  transactions: API.Transactions = new API.Transactions(this);
  /**
   * Operations related to users
   */
  users: API.Users = new API.Users(this);
  /**
   * Operations related to wallet automations
   */
  walletAutomations: API.WalletAutomations = new API.WalletAutomations(this);
  wallets: API.Wallets = new API.Wallets(this);
  webhooks: API.Webhooks = new API.Webhooks(this);
  accounts: API.Accounts = new API.Accounts(this);
  aggregations: API.Aggregations = new API.Aggregations(this);
  embeddedWallets: API.EmbeddedWallets = new API.EmbeddedWallets(this);
  analytics: API.Analytics = new API.Analytics(this);
  clientAuth: API.ClientAuth = new API.ClientAuth(this);
  shared: API.Shared = new API.Shared(this);
  fiat: API.Fiat = new API.Fiat(this);
  onramps: API.Onramps = new API.Onramps(this);
  funding: API.Funding = new API.Funding(this);
  crossApp: API.CrossApp = new API.CrossApp(this);
  oAuth: API.OAuth = new API.OAuth(this);
  yield: API.Yield = new API.Yield(this);
  krakenEmbed: API.KrakenEmbed = new API.KrakenEmbed(this);
  actions: API.Actions = new API.Actions(this);
  swaps: API.Swaps = new API.Swaps(this);
}

PrivyAPI.Apps = Apps;
PrivyAPI.Cards = Cards;
PrivyAPI.Intents = Intents;
PrivyAPI.KeyQuorums = KeyQuorums;
PrivyAPI.Organizations = Organizations;
PrivyAPI.Policies = Policies;
PrivyAPI.Transactions = Transactions;
PrivyAPI.Users = Users;
PrivyAPI.WalletAutomations = WalletAutomations;
PrivyAPI.Wallets = Wallets;
PrivyAPI.Webhooks = Webhooks;
PrivyAPI.Accounts = Accounts;
PrivyAPI.Aggregations = Aggregations;
PrivyAPI.EmbeddedWallets = EmbeddedWallets;
PrivyAPI.Analytics = Analytics;
PrivyAPI.ClientAuth = ClientAuth;
PrivyAPI.Shared = Shared;
PrivyAPI.Fiat = Fiat;
PrivyAPI.Onramps = Onramps;
PrivyAPI.Funding = Funding;
PrivyAPI.CrossApp = CrossApp;
PrivyAPI.OAuth = OAuth;
PrivyAPI.Yield = Yield;
PrivyAPI.KrakenEmbed = KrakenEmbed;
PrivyAPI.Actions = Actions;
PrivyAPI.Swaps = Swaps;

export declare namespace PrivyAPI {
  export type RequestOptions = Opts.RequestOptions;

  export import Cursor = Pagination.Cursor;
  export { type CursorParams as CursorParams, type CursorResponse as CursorResponse };

  export {
    Apps as Apps,
    type AllowlistDeletionResponse as AllowlistDeletionResponse,
    type AllowlistEntry as AllowlistEntry,
    type AppAllowlistConfig as AppAllowlistConfig,
    type AppCustomOAuthProvider as AppCustomOAuthProvider,
    type AppResponse as AppResponse,
    type Caip2 as Caip2,
    type CaptchaProvider as CaptchaProvider,
    type Currency as Currency,
    type CurrencyAsset as CurrencyAsset,
    type DenylistEmailDomainInput as DenylistEmailDomainInput,
    type DenylistEmailInput as DenylistEmailInput,
    type DenylistEntry as DenylistEntry,
    type DenylistEntryCreateRequestBody as DenylistEntryCreateRequestBody,
    type DenylistEntryDeleteRequestBody as DenylistEntryDeleteRequestBody,
    type DenylistEthereumAddressInput as DenylistEthereumAddressInput,
    type DenylistListResponse as DenylistListResponse,
    type DenylistPhoneInput as DenylistPhoneInput,
    type DenylistRuleType as DenylistRuleType,
    type DenylistSolanaAddressInput as DenylistSolanaAddressInput,
    type EmailDomain as EmailDomain,
    type EmailDomainInviteInput as EmailDomainInviteInput,
    type EmailInviteInput as EmailInviteInput,
    type EmbeddedWalletChainConfig as EmbeddedWalletChainConfig,
    type EmbeddedWalletConfigSchema as EmbeddedWalletConfigSchema,
    type EmbeddedWalletCreateOnLogin as EmbeddedWalletCreateOnLogin,
    type EmbeddedWalletInputSchema as EmbeddedWalletInputSchema,
    type EmbeddedWalletMode as EmbeddedWalletMode,
    type FundingConfigResponseSchema as FundingConfigResponseSchema,
    type FundingMethodEnum as FundingMethodEnum,
    type FundingOption as FundingOption,
    type GasSpendCurrency as GasSpendCurrency,
    type GasSpendRequestBody as GasSpendRequestBody,
    type GasSpendResponseBody as GasSpendResponseBody,
    type MfaMethod as MfaMethod,
    type PhoneInviteInput as PhoneInviteInput,
    type TelegramAuthConfigSchema as TelegramAuthConfigSchema,
    type TestAccount as TestAccount,
    type TestAccountsResponse as TestAccountsResponse,
    type TransactionMfaEnforcementMode as TransactionMfaEnforcementMode,
    type UserInviteInput as UserInviteInput,
    type UserOwnedRecoveryOption as UserOwnedRecoveryOption,
    type WalletInviteInput as WalletInviteInput,
    type AppGetGasSpendParams as AppGetGasSpendParams,
  };

  export {
    Cards as Cards,
    type CardIssuingBankAgreement as CardIssuingBankAgreement,
    type CardIssuingBankInfo as CardIssuingBankInfo,
    type CardIssuingCancellationReason as CardIssuingCancellationReason,
    type CardIssuingCardResponse as CardIssuingCardResponse,
    type CardIssuingCardStatus as CardIssuingCardStatus,
    type CardIssuingCardholder as CardIssuingCardholder,
    type CardIssuingCardsResponse as CardIssuingCardsResponse,
    type CardIssuingConfig as CardIssuingConfig,
    type CardIssuingConfigQueryParams as CardIssuingConfigQueryParams,
    type CardIssuingConfigResponse as CardIssuingConfigResponse,
    type CardIssuingCreateCardInput as CardIssuingCreateCardInput,
    type CardIssuingCustomerBankTermsRequiredResponse as CardIssuingCustomerBankTermsRequiredResponse,
    type CardIssuingCustomerConsentsRequestBody as CardIssuingCustomerConsentsRequestBody,
    type CardIssuingCustomerElectronicDisclosureRequiredResponse as CardIssuingCustomerElectronicDisclosureRequiredResponse,
    type CardIssuingCustomerErrorResponse as CardIssuingCustomerErrorResponse,
    type CardIssuingCustomerInput as CardIssuingCustomerInput,
    type CardIssuingCustomerKYCRequiredResponse as CardIssuingCustomerKYCRequiredResponse,
    type CardIssuingCustomerNotCreatedResponse as CardIssuingCustomerNotCreatedResponse,
    type CardIssuingCustomerPendingResponse as CardIssuingCustomerPendingResponse,
    type CardIssuingCustomerProviderTermsRequiredResponse as CardIssuingCustomerProviderTermsRequiredResponse,
    type CardIssuingCustomerReadyResponse as CardIssuingCustomerReadyResponse,
    type CardIssuingCustomerRejectedResponse as CardIssuingCustomerRejectedResponse,
    type CardIssuingCustomerRejectionReason as CardIssuingCustomerRejectionReason,
    type CardIssuingCustomerResponse as CardIssuingCustomerResponse,
    type CardIssuingCustomerUnderReviewResponse as CardIssuingCustomerUnderReviewResponse,
    type CardIssuingDispute as CardIssuingDispute,
    type CardIssuingDisputeStatus as CardIssuingDisputeStatus,
    type CardIssuingEphemeralKey as CardIssuingEphemeralKey,
    type CardIssuingEphemeralKeyRequestBody as CardIssuingEphemeralKeyRequestBody,
    type CardIssuingEphemeralKeyResponse as CardIssuingEphemeralKeyResponse,
    type CardIssuingErc4626VaultFundingSource as CardIssuingErc4626VaultFundingSource,
    type CardIssuingErc4626VaultProvider as CardIssuingErc4626VaultProvider,
    type CardIssuingFundingSource as CardIssuingFundingSource,
    type CardIssuingListCardsInput as CardIssuingListCardsInput,
    type CardIssuingListTransactionsInput as CardIssuingListTransactionsInput,
    type CardIssuingMerchant as CardIssuingMerchant,
    type CardIssuingPinUpdate as CardIssuingPinUpdate,
    type CardIssuingReplaceCardRequestBody as CardIssuingReplaceCardRequestBody,
    type CardIssuingReplacementReason as CardIssuingReplacementReason,
    type CardIssuingStatementQueryParams as CardIssuingStatementQueryParams,
    type CardIssuingTempoEarnVaultFundingSource as CardIssuingTempoEarnVaultFundingSource,
    type CardIssuingTransactionResponse as CardIssuingTransactionResponse,
    type CardIssuingTransactionStatus as CardIssuingTransactionStatus,
    type CardIssuingTransactionsResponse as CardIssuingTransactionsResponse,
    type CardIssuingUpdateCardInput as CardIssuingUpdateCardInput,
    type CardIssuingWalletFundingSource as CardIssuingWalletFundingSource,
  };

  export {
    Intents as Intents,
    type BaseActionResult as BaseActionResult,
    type BaseIntentResponse as BaseIntentResponse,
    type ConditionSetDeleteIntentResponse as ConditionSetDeleteIntentResponse,
    type ConditionSetIntentDeleteRequestBody as ConditionSetIntentDeleteRequestBody,
    type ConditionSetIntentDeleteRequestDetails as ConditionSetIntentDeleteRequestDetails,
    type ConditionSetIntentResponse as ConditionSetIntentResponse,
    type ConditionSetItemDeleteIntentResponse as ConditionSetItemDeleteIntentResponse,
    type ConditionSetItemIntentCreateRequestDetails as ConditionSetItemIntentCreateRequestDetails,
    type ConditionSetItemIntentDeleteRequestBody as ConditionSetItemIntentDeleteRequestBody,
    type ConditionSetItemIntentDeleteRequestDetails as ConditionSetItemIntentDeleteRequestDetails,
    type ConditionSetItemIntentPatchRequestDetails as ConditionSetItemIntentPatchRequestDetails,
    type ConditionSetItemIntentRequestDetails as ConditionSetItemIntentRequestDetails,
    type ConditionSetItemIntentResponse as ConditionSetItemIntentResponse,
    type ConditionSetItemIntentUpdateRequestDetails as ConditionSetItemIntentUpdateRequestDetails,
    type ConditionSetItemMutateIntentResponse as ConditionSetItemMutateIntentResponse,
    type ConditionSetItemUpdateIntentResponse as ConditionSetItemUpdateIntentResponse,
    type IntentAuthorization as IntentAuthorization,
    type IntentAuthorizationKeyMember as IntentAuthorizationKeyMember,
    type IntentAuthorizationKeyQuorum as IntentAuthorizationKeyQuorum,
    type IntentAuthorizationKeyQuorumMember as IntentAuthorizationKeyQuorumMember,
    type IntentAuthorizationMember as IntentAuthorizationMember,
    type IntentAuthorizationUserMember as IntentAuthorizationUserMember,
    type IntentAuthorizeInput as IntentAuthorizeInput,
    type IntentCreationHeaders as IntentCreationHeaders,
    type IntentResponse as IntentResponse,
    type IntentStatus as IntentStatus,
    type IntentType as IntentType,
    type KeyQuorumDeleteIntentResponse as KeyQuorumDeleteIntentResponse,
    type KeyQuorumIntentDeleteRequestBody as KeyQuorumIntentDeleteRequestBody,
    type KeyQuorumIntentDeleteRequestDetails as KeyQuorumIntentDeleteRequestDetails,
    type KeyQuorumIntentRequestDetails as KeyQuorumIntentRequestDetails,
    type KeyQuorumIntentRequestDetailsUnion as KeyQuorumIntentRequestDetailsUnion,
    type KeyQuorumIntentResponse as KeyQuorumIntentResponse,
    type KeyQuorumUpdateIntentResponse as KeyQuorumUpdateIntentResponse,
    type PolicyDeleteIntentResponse as PolicyDeleteIntentResponse,
    type PolicyIntentDeleteRequestBody as PolicyIntentDeleteRequestBody,
    type PolicyIntentDeleteRequestDetails as PolicyIntentDeleteRequestDetails,
    type PolicyIntentRequestDetails as PolicyIntentRequestDetails,
    type PolicyIntentRequestDetailsUnion as PolicyIntentRequestDetailsUnion,
    type PolicyIntentResponse as PolicyIntentResponse,
    type PolicyUpdateIntentResponse as PolicyUpdateIntentResponse,
    type RawSignIntentRequestDetails as RawSignIntentRequestDetails,
    type RawSignIntentResponse as RawSignIntentResponse,
    type RpcIntentRequestDetails as RpcIntentRequestDetails,
    type RpcIntentResponse as RpcIntentResponse,
    type RuleDeleteIntentResponse as RuleDeleteIntentResponse,
    type RuleIntentCreateRequestDetails as RuleIntentCreateRequestDetails,
    type RuleIntentDeleteRequestBody as RuleIntentDeleteRequestBody,
    type RuleIntentDeleteRequestDetails as RuleIntentDeleteRequestDetails,
    type RuleIntentRequestDetails as RuleIntentRequestDetails,
    type RuleIntentResponse as RuleIntentResponse,
    type RuleIntentUpdateRequestDetails as RuleIntentUpdateRequestDetails,
    type RuleMutateIntentResponse as RuleMutateIntentResponse,
    type TransferIntentRequestDetails as TransferIntentRequestDetails,
    type TransferIntentResponse as TransferIntentResponse,
    type WalletIntentResponse as WalletIntentResponse,
    type IntentResponsesCursor as IntentResponsesCursor,
    type IntentListParams as IntentListParams,
    type IntentAuthorizeParams as IntentAuthorizeParams,
    type IntentCreateConditionSetItemsParams as IntentCreateConditionSetItemsParams,
    type IntentCreatePolicyRuleParams as IntentCreatePolicyRuleParams,
    type IntentDeleteConditionSetParams as IntentDeleteConditionSetParams,
    type IntentDeleteConditionSetItemParams as IntentDeleteConditionSetItemParams,
    type IntentDeleteKeyQuorumParams as IntentDeleteKeyQuorumParams,
    type IntentDeletePolicyParams as IntentDeletePolicyParams,
    type IntentDeletePolicyRuleParams as IntentDeletePolicyRuleParams,
    type IntentRawSignParams as IntentRawSignParams,
    type IntentRpcParams as IntentRpcParams,
    type IntentTransferParams as IntentTransferParams,
    type IntentUpdateConditionSetItemParams as IntentUpdateConditionSetItemParams,
    type IntentUpdateConditionSetItemsParams as IntentUpdateConditionSetItemsParams,
    type IntentUpdateKeyQuorumParams as IntentUpdateKeyQuorumParams,
    type IntentUpdatePolicyParams as IntentUpdatePolicyParams,
    type IntentUpdatePolicyRuleParams as IntentUpdatePolicyRuleParams,
    type IntentUpdateWalletParams as IntentUpdateWalletParams,
  };

  export {
    KeyQuorums as KeyQuorums,
    type AuthorizationKey as AuthorizationKey,
    type KeyQuorum as KeyQuorum,
    type KeyQuorumAuthorizationHeaders as KeyQuorumAuthorizationHeaders,
    type KeyQuorumCreateRequestBody as KeyQuorumCreateRequestBody,
    type KeyQuorumUpdateRequestBody as KeyQuorumUpdateRequestBody,
    type KeyQuorumsResponse as KeyQuorumsResponse,
    type KeyQuoraCursor as KeyQuoraCursor,
    type KeyQuorumCreateParams as KeyQuorumCreateParams,
    type KeyQuorumListParams as KeyQuorumListParams,
    type KeyQuorumDeleteParams as KeyQuorumDeleteParams,
    type KeyQuorumUpdateParams as KeyQuorumUpdateParams,
  };

  export {
    Organizations as Organizations,
    type Organization as Organization,
    type OrganizationCreateRequestBody as OrganizationCreateRequestBody,
    type OrganizationDefaultWalletConfigurations as OrganizationDefaultWalletConfigurations,
    type OrganizationDefaultWalletConfigurationsUpdate as OrganizationDefaultWalletConfigurationsUpdate,
    type OrganizationUpdateRequestBody as OrganizationUpdateRequestBody,
    type OrganizationWalletConfiguration as OrganizationWalletConfiguration,
    type OrganizationsListResponse as OrganizationsListResponse,
    type OrganizationsCursor as OrganizationsCursor,
    type OrganizationCreateParams as OrganizationCreateParams,
    type OrganizationUpdateParams as OrganizationUpdateParams,
    type OrganizationListParams as OrganizationListParams,
  };

  export {
    Policies as Policies,
    type AbiParameter as AbiParameter,
    type AbiSchema as AbiSchema,
    type ActionRequestBodyCondition as ActionRequestBodyCondition,
    type AggregationCondition as AggregationCondition,
    type ConditionOperator as ConditionOperator,
    type ConditionSet as ConditionSet,
    type ConditionSetAuthorizationHeaders as ConditionSetAuthorizationHeaders,
    type ConditionSetItem as ConditionSetItem,
    type ConditionSetItemRequestParams as ConditionSetItemRequestParams,
    type ConditionSetItemValueInput as ConditionSetItemValueInput,
    type ConditionSetItems as ConditionSetItems,
    type ConditionSetItemsRequestBody as ConditionSetItemsRequestBody,
    type ConditionSetItemsResponse as ConditionSetItemsResponse,
    type ConditionSetRequestBody as ConditionSetRequestBody,
    type ConditionSetRequestParams as ConditionSetRequestParams,
    type ConditionValue as ConditionValue,
    type Ethereum7702AuthorizationCondition as Ethereum7702AuthorizationCondition,
    type EthereumCalldataCondition as EthereumCalldataCondition,
    type EthereumTransactionCondition as EthereumTransactionCondition,
    type EthereumTransactionConditionField as EthereumTransactionConditionField,
    type EthereumTypedDataDomainCondition as EthereumTypedDataDomainCondition,
    type EthereumTypedDataDomainConditionField as EthereumTypedDataDomainConditionField,
    type EthereumTypedDataMessageCondition as EthereumTypedDataMessageCondition,
    type MessageSigningCondition as MessageSigningCondition,
    type MessageSigningField as MessageSigningField,
    type PoliciesResponse as PoliciesResponse,
    type Policy as Policy,
    type PolicyAction as PolicyAction,
    type PolicyAuthorizationHeaders as PolicyAuthorizationHeaders,
    type PolicyCondition as PolicyCondition,
    type PolicyListItem as PolicyListItem,
    type PolicyMethod as PolicyMethod,
    type PolicyRequestBody as PolicyRequestBody,
    type PolicyRuleRequestBody as PolicyRuleRequestBody,
    type PolicyRuleRequestParams as PolicyRuleRequestParams,
    type PolicyRuleResponse as PolicyRuleResponse,
    type SolanaIdl as SolanaIdl,
    type SolanaInstructionDataCondition as SolanaInstructionDataCondition,
    type SolanaProgramInstructionCondition as SolanaProgramInstructionCondition,
    type SolanaSystemProgramInstructionCondition as SolanaSystemProgramInstructionCondition,
    type SolanaSystemProgramInstructionConditionField as SolanaSystemProgramInstructionConditionField,
    type SolanaTokenProgramInstructionCondition as SolanaTokenProgramInstructionCondition,
    type SolanaTokenProgramInstructionConditionField as SolanaTokenProgramInstructionConditionField,
    type SuiTransactionCommandCondition as SuiTransactionCommandCondition,
    type SuiTransactionCommandOperator as SuiTransactionCommandOperator,
    type SuiTransferObjectsCommandCondition as SuiTransferObjectsCommandCondition,
    type SuiTransferObjectsCommandField as SuiTransferObjectsCommandField,
    type SystemCondition as SystemCondition,
    type TempoTransactionCondition as TempoTransactionCondition,
    type TempoTransactionConditionField as TempoTransactionConditionField,
    type TronCalldataCondition as TronCalldataCondition,
    type TronTransactionCondition as TronTransactionCondition,
    type TronTransactionConditionField as TronTransactionConditionField,
    type TypedDataInput as TypedDataInput,
    type UpdateConditionSetItemRequestBody as UpdateConditionSetItemRequestBody,
    type UpdateConditionSetRequestBody as UpdateConditionSetRequestBody,
    type XrplTransactionCondition as XrplTransactionCondition,
    type XrplTransactionConditionField as XrplTransactionConditionField,
    type PolicyListItemsCursor as PolicyListItemsCursor,
    type PolicyCreateParams as PolicyCreateParams,
    type PolicyListParams as PolicyListParams,
    type PolicyCreateRuleParams as PolicyCreateRuleParams,
    type PolicyDeleteParams as PolicyDeleteParams,
    type PolicyDeleteRuleParams as PolicyDeleteRuleParams,
    type PolicyUpdateParams as PolicyUpdateParams,
    type PolicyUpdateRuleParams as PolicyUpdateRuleParams,
    type PolicyGetRuleParams as PolicyGetRuleParams,
  };

  export {
    Transactions as Transactions,
    type BlockchainTransactionStatus as BlockchainTransactionStatus,
    type Transaction as Transaction,
    type TransactionList as TransactionList,
    type TransactionScanningAssetDiff as TransactionScanningAssetDiff,
    type TransactionScanningAssetInfo as TransactionScanningAssetInfo,
    type TransactionScanningAssetValue as TransactionScanningAssetValue,
    type TransactionScanningCalldata as TransactionScanningCalldata,
    type TransactionScanningExposure as TransactionScanningExposure,
    type TransactionScanningMetadata as TransactionScanningMetadata,
    type TransactionScanningParams as TransactionScanningParams,
    type TransactionScanningRequestBody as TransactionScanningRequestBody,
    type TransactionScanningResponseBody as TransactionScanningResponseBody,
    type TransactionScanningRpcRequest as TransactionScanningRpcRequest,
    type TransactionScanningSimulationErrorResult as TransactionScanningSimulationErrorResult,
    type TransactionScanningSimulationResult as TransactionScanningSimulationResult,
    type TransactionScanningSimulationSuccessResult as TransactionScanningSimulationSuccessResult,
    type TransactionScanningValidationErrorResult as TransactionScanningValidationErrorResult,
    type TransactionScanningValidationResult as TransactionScanningValidationResult,
    type TransactionScanningValidationSuccessResult as TransactionScanningValidationSuccessResult,
  };

  export {
    Users as Users,
    type AuthenticatedUser as AuthenticatedUser,
    type ClientSessionUpdateAction as ClientSessionUpdateAction,
    type CrossAppEmbeddedWallet as CrossAppEmbeddedWallet,
    type CrossAppSmartWallet as CrossAppSmartWallet,
    type CustomMetadata as CustomMetadata,
    type EmailMfaMethod as EmailMfaMethod,
    type EmbeddedWalletRecoveryMethod as EmbeddedWalletRecoveryMethod,
    type LinkedAccount as LinkedAccount,
    type LinkedAccountAppleInput as LinkedAccountAppleInput,
    type LinkedAccountAppleOAuth as LinkedAccountAppleOAuth,
    type LinkedAccountAuthorizationKey as LinkedAccountAuthorizationKey,
    type LinkedAccountBaseWallet as LinkedAccountBaseWallet,
    type LinkedAccountBaseWalletType as LinkedAccountBaseWalletType,
    type LinkedAccountBitcoinSegwitEmbeddedWallet as LinkedAccountBitcoinSegwitEmbeddedWallet,
    type LinkedAccountBitcoinTaprootEmbeddedWallet as LinkedAccountBitcoinTaprootEmbeddedWallet,
    type LinkedAccountCrossApp as LinkedAccountCrossApp,
    type LinkedAccountCurveSigningEmbeddedWallet as LinkedAccountCurveSigningEmbeddedWallet,
    type LinkedAccountCustomJwtInput as LinkedAccountCustomJwtInput,
    type LinkedAccountCustomJwt as LinkedAccountCustomJwt,
    type LinkedAccountCustomOAuth as LinkedAccountCustomOAuth,
    type LinkedAccountDiscordInput as LinkedAccountDiscordInput,
    type LinkedAccountDiscordOAuth as LinkedAccountDiscordOAuth,
    type LinkedAccountEmail as LinkedAccountEmail,
    type LinkedAccountEmailInput as LinkedAccountEmailInput,
    type LinkedAccountEmbeddedWallet as LinkedAccountEmbeddedWallet,
    type LinkedAccountEmbeddedWalletWithID as LinkedAccountEmbeddedWalletWithID,
    type LinkedAccountEthereum as LinkedAccountEthereum,
    type LinkedAccountEthereumEmbeddedWallet as LinkedAccountEthereumEmbeddedWallet,
    type LinkedAccountFarcaster as LinkedAccountFarcaster,
    type LinkedAccountFarcasterInput as LinkedAccountFarcasterInput,
    type LinkedAccountGitHubInput as LinkedAccountGitHubInput,
    type LinkedAccountGitHubOAuth as LinkedAccountGitHubOAuth,
    type LinkedAccountGoogleInput as LinkedAccountGoogleInput,
    type LinkedAccountGoogleOAuth as LinkedAccountGoogleOAuth,
    type LinkedAccountInput as LinkedAccountInput,
    type LinkedAccountInstagramInput as LinkedAccountInstagramInput,
    type LinkedAccountInstagramOAuth as LinkedAccountInstagramOAuth,
    type LinkedAccountLineInput as LinkedAccountLineInput,
    type LinkedAccountLineOAuth as LinkedAccountLineOAuth,
    type LinkedAccountLinkedInInput as LinkedAccountLinkedInInput,
    type LinkedAccountLinkedInOAuth as LinkedAccountLinkedInOAuth,
    type LinkedAccountPasskey as LinkedAccountPasskey,
    type LinkedAccountPasskeyCredentialDeviceType as LinkedAccountPasskeyCredentialDeviceType,
    type LinkedAccountPasskeyInput as LinkedAccountPasskeyInput,
    type LinkedAccountPhone as LinkedAccountPhone,
    type LinkedAccountPhoneInput as LinkedAccountPhoneInput,
    type LinkedAccountSmartWallet as LinkedAccountSmartWallet,
    type LinkedAccountSolana as LinkedAccountSolana,
    type LinkedAccountSolanaEmbeddedWallet as LinkedAccountSolanaEmbeddedWallet,
    type LinkedAccountSpotifyInput as LinkedAccountSpotifyInput,
    type LinkedAccountSpotifyOAuth as LinkedAccountSpotifyOAuth,
    type LinkedAccountTelegram as LinkedAccountTelegram,
    type LinkedAccountTelegramInput as LinkedAccountTelegramInput,
    type LinkedAccountTiktokInput as LinkedAccountTiktokInput,
    type LinkedAccountTiktokOAuth as LinkedAccountTiktokOAuth,
    type LinkedAccountTwitchInput as LinkedAccountTwitchInput,
    type LinkedAccountTwitchOAuth as LinkedAccountTwitchOAuth,
    type LinkedAccountTwitterInput as LinkedAccountTwitterInput,
    type LinkedAccountTwitterOAuth as LinkedAccountTwitterOAuth,
    type LinkedAccountType as LinkedAccountType,
    type LinkedAccountWalletInput as LinkedAccountWalletInput,
    type LinkedMfaMethod as LinkedMfaMethod,
    type OAuthTokens as OAuthTokens,
    type PasskeyMfaMethod as PasskeyMfaMethod,
    type PatchUsersCustomMetadata as PatchUsersCustomMetadata,
    type SMSMfaMethod as SMSMfaMethod,
    type TotpMfaMethod as TotpMfaMethod,
    type User as User,
    type UserBatchCreateInput as UserBatchCreateInput,
    type UserWithIdentityToken as UserWithIdentityToken,
    type UsersCursor as UsersCursor,
    type UserCreateParams as UserCreateParams,
    type UserListParams as UserListParams,
    type UserGetByCustomAuthIDParams as UserGetByCustomAuthIDParams,
    type UserGetByDiscordUsernameParams as UserGetByDiscordUsernameParams,
    type UserGetByEmailAddressParams as UserGetByEmailAddressParams,
    type UserGetByFarcasterIDParams as UserGetByFarcasterIDParams,
    type UserGetByGitHubUsernameParams as UserGetByGitHubUsernameParams,
    type UserGetByPhoneNumberParams as UserGetByPhoneNumberParams,
    type UserGetBySmartWalletAddressParams as UserGetBySmartWalletAddressParams,
    type UserGetByTelegramUserIDParams as UserGetByTelegramUserIDParams,
    type UserGetByTelegramUsernameParams as UserGetByTelegramUsernameParams,
    type UserGetByTwitterSubjectParams as UserGetByTwitterSubjectParams,
    type UserGetByTwitterUsernameParams as UserGetByTwitterUsernameParams,
    type UserGetByWalletAddressParams as UserGetByWalletAddressParams,
    type UserPregenerateWalletsParams as UserPregenerateWalletsParams,
    type UserSearchParams as UserSearchParams,
    type UserSetCustomMetadataParams as UserSetCustomMetadataParams,
    type UserUnlinkLinkedAccountParams as UserUnlinkLinkedAccountParams,
  };

  export {
    WalletAutomations as WalletAutomations,
    type AutomationActionConfig as AutomationActionConfig,
    type AutomationActionConfigInput as AutomationActionConfigInput,
    type AutomationAssetFilter as AutomationAssetFilter,
    type AutomationAssetFilterAll as AutomationAssetFilterAll,
    type AutomationAssetFilterExclude as AutomationAssetFilterExclude,
    type AutomationAssetFilterInclude as AutomationAssetFilterInclude,
    type AutomationAssetFilterInput as AutomationAssetFilterInput,
    type AutomationAssetFilterInputExclude as AutomationAssetFilterInputExclude,
    type AutomationAssetFilterInputInclude as AutomationAssetFilterInputInclude,
    type AutomationAssetSpec as AutomationAssetSpec,
    type AutomationAssetSpecInput as AutomationAssetSpecInput,
    type AutomationConfig as AutomationConfig,
    type AutomationConfigInput as AutomationConfigInput,
    type AutomationDepositTriggerConfig as AutomationDepositTriggerConfig,
    type AutomationDepositTriggerConfigInput as AutomationDepositTriggerConfigInput,
    type AutomationDestinationAsset as AutomationDestinationAsset,
    type AutomationDestinationAssetInput as AutomationDestinationAssetInput,
    type AutomationEarnDepositActionConfig as AutomationEarnDepositActionConfig,
    type AutomationEarnDepositActionConfigInput as AutomationEarnDepositActionConfigInput,
    type AutomationSwapActionConfig as AutomationSwapActionConfig,
    type AutomationSwapActionConfigInput as AutomationSwapActionConfigInput,
    type AutomationTriggerConfig as AutomationTriggerConfig,
    type AutomationTriggerConfigInput as AutomationTriggerConfigInput,
    type CreateAutomationRequestBody as CreateAutomationRequestBody,
    type SwapAttachmentParams as SwapAttachmentParams,
    type UpdateAutomationRequestBody as UpdateAutomationRequestBody,
    type WalletAutomationExecutionListResponse as WalletAutomationExecutionListResponse,
    type WalletAutomationExecutionResponse as WalletAutomationExecutionResponse,
    type WalletAutomationExecutionStatus as WalletAutomationExecutionStatus,
    type WalletAutomationListResponse as WalletAutomationListResponse,
    type WalletAutomationReindexAssetResult as WalletAutomationReindexAssetResult,
    type WalletAutomationReindexAssetStatus as WalletAutomationReindexAssetStatus,
    type WalletAutomationReindexCaip2 as WalletAutomationReindexCaip2,
    type WalletAutomationReindexRequestBody as WalletAutomationReindexRequestBody,
    type WalletAutomationReindexResponse as WalletAutomationReindexResponse,
    type WalletAutomationResponse as WalletAutomationResponse,
    type WalletAutomationStatus as WalletAutomationStatus,
    type WalletAutomationSuccessResponse as WalletAutomationSuccessResponse,
    type WalletAutomationResponsesCursor as WalletAutomationResponsesCursor,
    type WalletAutomationExecutionResponsesCursor as WalletAutomationExecutionResponsesCursor,
    type WalletAutomationCreateParams as WalletAutomationCreateParams,
    type WalletAutomationUpdateParams as WalletAutomationUpdateParams,
    type WalletAutomationListParams as WalletAutomationListParams,
    type WalletAutomationListExecutionsParams as WalletAutomationListExecutionsParams,
    type WalletAutomationReindexParams as WalletAutomationReindexParams,
  };

  export {
    Wallets as Wallets,
    type AccessListEntry as AccessListEntry,
    type AdditionalSignerInput as AdditionalSignerInput,
    type AdditionalSignerItemInput as AdditionalSignerItemInput,
    type Address as Address,
    type AdvancedSwapPlatformFee as AdvancedSwapPlatformFee,
    type AdvancedSwapRequestBody as AdvancedSwapRequestBody,
    type AdvancedSwapResponse as AdvancedSwapResponse,
    type AmountType as AmountType,
    type AptosBcsHex as AptosBcsHex,
    type AptosRpcInput as AptosRpcInput,
    type AptosRpcResponse as AptosRpcResponse,
    type AptosSignTransactionRpcInput as AptosSignTransactionRpcInput,
    type AptosSignTransactionRpcInputParams as AptosSignTransactionRpcInputParams,
    type AptosSignTransactionRpcResponse as AptosSignTransactionRpcResponse,
    type AptosSignTransactionRpcResponseData as AptosSignTransactionRpcResponseData,
    type AptosSignedTransactionBcsHex as AptosSignedTransactionBcsHex,
    type AttachWalletAutomationRequestBody as AttachWalletAutomationRequestBody,
    type AttachedWalletAutomation as AttachedWalletAutomation,
    type AuthorizationKeyDashboardResponse as AuthorizationKeyDashboardResponse,
    type AuthorizationKeyResponse as AuthorizationKeyResponse,
    type AuthorizationKeyRole as AuthorizationKeyRole,
    type CreateCryptoDepositAccountRequestBody as CreateCryptoDepositAccountRequestBody,
    type CreateCryptoDepositAccountResponse as CreateCryptoDepositAccountResponse,
    type CreateCryptoDepositAccountWithConfigRequestBody as CreateCryptoDepositAccountWithConfigRequestBody,
    type CreateCryptoDepositAccountWithRouteRequestBody as CreateCryptoDepositAccountWithRouteRequestBody,
    type CryptoDepositAccountCaip2 as CryptoDepositAccountCaip2,
    type CryptoDepositAccountChain as CryptoDepositAccountChain,
    type CryptoDepositAccountConfigResponse as CryptoDepositAccountConfigResponse,
    type CryptoDepositAccountConfigSearchResponse as CryptoDepositAccountConfigSearchResponse,
    type CryptoDepositAccountSearchCurrency as CryptoDepositAccountSearchCurrency,
    type CryptoDepositAccountSourceChain as CryptoDepositAccountSourceChain,
    type CryptoDepositAccountSourceCurrency as CryptoDepositAccountSourceCurrency,
    type CryptoDepositAddressRoute as CryptoDepositAddressRoute,
    type CryptoDepositAddressStrategy as CryptoDepositAddressStrategy,
    type CryptoDepositAsset as CryptoDepositAsset,
    type CryptoDepositAssetFilter as CryptoDepositAssetFilter,
    type CryptoDepositAssetFilterAll as CryptoDepositAssetFilterAll,
    type CryptoDepositAssetFilterExclude as CryptoDepositAssetFilterExclude,
    type CryptoDepositAssetFilterInclude as CryptoDepositAssetFilterInclude,
    type CurveSigningChainType as CurveSigningChainType,
    type CurveType as CurveType,
    type CustodialWallet as CustodialWallet,
    type CustodialWalletChain as CustodialWalletChain,
    type CustodialWalletChainType as CustodialWalletChainType,
    type CustodialWalletCreateInput as CustodialWalletCreateInput,
    type CustodialWalletProvider as CustodialWalletProvider,
    type CustomTokenTransferSource as CustomTokenTransferSource,
    type DepositAccountCryptoQuoteAmount as DepositAccountCryptoQuoteAmount,
    type DepositAccountCryptoQuoteAsset as DepositAccountCryptoQuoteAsset,
    type DepositAccountCryptoQuoteRequestBody as DepositAccountCryptoQuoteRequestBody,
    type DepositAccountCryptoQuoteResponse as DepositAccountCryptoQuoteResponse,
    type DerivationInput as DerivationInput,
    type DetachWalletAutomationRequestBody as DetachWalletAutomationRequestBody,
    type DeveloperFee as DeveloperFee,
    type EncryptedAuthorizationKey as EncryptedAuthorizationKey,
    type EncryptedBoundAuthenticateResponse as EncryptedBoundAuthenticateResponse,
    type EncryptedWalletAuthenticateResponse as EncryptedWalletAuthenticateResponse,
    type EntityID as EntityID,
    type EthereumPersonalSignRpcInput as EthereumPersonalSignRpcInput,
    type EthereumPersonalSignRpcInputParams as EthereumPersonalSignRpcInputParams,
    type EthereumPersonalSignRpcResponse as EthereumPersonalSignRpcResponse,
    type EthereumPersonalSignRpcResponseData as EthereumPersonalSignRpcResponseData,
    type EthereumRpcInput as EthereumRpcInput,
    type EthereumRpcResponse as EthereumRpcResponse,
    type EthereumSecp256k1SignRpcInput as EthereumSecp256k1SignRpcInput,
    type EthereumSecp256k1SignRpcInputParams as EthereumSecp256k1SignRpcInputParams,
    type EthereumSecp256k1SignRpcResponse as EthereumSecp256k1SignRpcResponse,
    type EthereumSecp256k1SignRpcResponseData as EthereumSecp256k1SignRpcResponseData,
    type EthereumSendCallsCall as EthereumSendCallsCall,
    type EthereumSendCallsRpcInput as EthereumSendCallsRpcInput,
    type EthereumSendCallsRpcInputParams as EthereumSendCallsRpcInputParams,
    type EthereumSendCallsRpcResponse as EthereumSendCallsRpcResponse,
    type EthereumSendCallsRpcResponseData as EthereumSendCallsRpcResponseData,
    type EthereumSendTransactionRpcInput as EthereumSendTransactionRpcInput,
    type EthereumSendTransactionRpcInputParams as EthereumSendTransactionRpcInputParams,
    type EthereumSendTransactionRpcResponse as EthereumSendTransactionRpcResponse,
    type EthereumSendTransactionRpcResponseData as EthereumSendTransactionRpcResponseData,
    type EthereumSign7702Authorization as EthereumSign7702Authorization,
    type EthereumSign7702AuthorizationRpcInput as EthereumSign7702AuthorizationRpcInput,
    type EthereumSign7702AuthorizationRpcInputParams as EthereumSign7702AuthorizationRpcInputParams,
    type EthereumSign7702AuthorizationRpcResponse as EthereumSign7702AuthorizationRpcResponse,
    type EthereumSign7702AuthorizationRpcResponseData as EthereumSign7702AuthorizationRpcResponseData,
    type EthereumSignTransactionRpcInput as EthereumSignTransactionRpcInput,
    type EthereumSignTransactionRpcInputParams as EthereumSignTransactionRpcInputParams,
    type EthereumSignTransactionRpcResponse as EthereumSignTransactionRpcResponse,
    type EthereumSignTransactionRpcResponseData as EthereumSignTransactionRpcResponseData,
    type EthereumSignTypedDataRpcInput as EthereumSignTypedDataRpcInput,
    type EthereumSignTypedDataRpcInputParams as EthereumSignTypedDataRpcInputParams,
    type EthereumSignTypedDataRpcResponse as EthereumSignTypedDataRpcResponse,
    type EthereumSignTypedDataRpcResponseData as EthereumSignTypedDataRpcResponseData,
    type EthereumSignUserOperationRpcInput as EthereumSignUserOperationRpcInput,
    type EthereumSignUserOperationRpcInputParams as EthereumSignUserOperationRpcInputParams,
    type EthereumSignUserOperationRpcResponse as EthereumSignUserOperationRpcResponse,
    type EthereumSignUserOperationRpcResponseData as EthereumSignUserOperationRpcResponseData,
    type EthereumTypedDataInput as EthereumTypedDataInput,
    type ExportPrivateKeyRpcInput as ExportPrivateKeyRpcInput,
    type ExportPrivateKeyRpcResponse as ExportPrivateKeyRpcResponse,
    type ExportSeedPhraseRpcInput as ExportSeedPhraseRpcInput,
    type ExportSeedPhraseRpcResponse as ExportSeedPhraseRpcResponse,
    type ExportType as ExportType,
    type ExtendedChainType as ExtendedChainType,
    type FeeConfiguration as FeeConfiguration,
    type FeeLineItem as FeeLineItem,
    type FirstClassChainType as FirstClassChainType,
    type Gas as Gas,
    type GetByWalletAddressRequestBody as GetByWalletAddressRequestBody,
    type GetCryptoDepositAccountNextOrderResponse as GetCryptoDepositAccountNextOrderResponse,
    type GetCryptoDepositAccountOrderResponse as GetCryptoDepositAccountOrderResponse,
    type HDInitInput as HDInitInput,
    type HDPath as HDPath,
    type HDSubmitInput as HDSubmitInput,
    type HpkeAeadAlgorithm as HpkeAeadAlgorithm,
    type HpkeEncryption as HpkeEncryption,
    type HpkeImportConfig as HpkeImportConfig,
    type Hex as Hex,
    type IntentBinding as IntentBinding,
    type ListCryptoDepositAccountsResponse as ListCryptoDepositAccountsResponse,
    type NamedTokenTransferSource as NamedTokenTransferSource,
    type NearRpcRequestBody as NearRpcRequestBody,
    type NearRpcResponse as NearRpcResponse,
    type NearSignTransactionRpcRequestBody as NearSignTransactionRpcRequestBody,
    type NearSignTransactionRpcRequestBodyParams as NearSignTransactionRpcRequestBodyParams,
    type NearSignTransactionRpcResponse as NearSignTransactionRpcResponse,
    type NearSignTransactionRpcResponseData as NearSignTransactionRpcResponseData,
    type NearSignedTransactionBorshBase64 as NearSignedTransactionBorshBase64,
    type NearUnsignedTransactionBorshBase64 as NearUnsignedTransactionBorshBase64,
    type OutputWithPreviousTransactionData as OutputWithPreviousTransactionData,
    type PolicyInput as PolicyInput,
    type PrivateKeyExportInput as PrivateKeyExportInput,
    type PrivateKeyExportResponse as PrivateKeyExportResponse,
    type PrivateKeyInitInput as PrivateKeyInitInput,
    type PrivateKeySubmitInput as PrivateKeySubmitInput,
    type PrivyFee as PrivyFee,
    type Quantity as Quantity,
    type RawBoundAuthenticateResponse as RawBoundAuthenticateResponse,
    type RawSignBytesEncoding as RawSignBytesEncoding,
    type RawSignBytesHashFunction as RawSignBytesHashFunction,
    type RawSignBytesParams as RawSignBytesParams,
    type RawSignHashParams as RawSignHashParams,
    type RawSignInput as RawSignInput,
    type RawSignInputParams as RawSignInputParams,
    type RawSignResponse as RawSignResponse,
    type RawSignResponseData as RawSignResponseData,
    type RawWalletAuthenticateResponse as RawWalletAuthenticateResponse,
    type RecipientPublicKey as RecipientPublicKey,
    type RelayerFee as RelayerFee,
    type RpcSponsorAsset as RpcSponsorAsset,
    type RpcSponsorOptions as RpcSponsorOptions,
    type SeedPhraseExportInput as SeedPhraseExportInput,
    type SeedPhraseExportResponse as SeedPhraseExportResponse,
    type SignatureOptions as SignatureOptions,
    type SignatureType as SignatureType,
    type SigningAlgorithm as SigningAlgorithm,
    type SolanaRpcInput as SolanaRpcInput,
    type SolanaRpcResponse as SolanaRpcResponse,
    type SolanaSignAndSendTransactionRpcInput as SolanaSignAndSendTransactionRpcInput,
    type SolanaSignAndSendTransactionRpcInputParams as SolanaSignAndSendTransactionRpcInputParams,
    type SolanaSignAndSendTransactionRpcResponse as SolanaSignAndSendTransactionRpcResponse,
    type SolanaSignAndSendTransactionRpcResponseData as SolanaSignAndSendTransactionRpcResponseData,
    type SolanaSignMessageRpcInput as SolanaSignMessageRpcInput,
    type SolanaSignMessageRpcInputParams as SolanaSignMessageRpcInputParams,
    type SolanaSignMessageRpcResponse as SolanaSignMessageRpcResponse,
    type SolanaSignMessageRpcResponseData as SolanaSignMessageRpcResponseData,
    type SolanaSignTransactionRpcInput as SolanaSignTransactionRpcInput,
    type SolanaSignTransactionRpcInputParams as SolanaSignTransactionRpcInputParams,
    type SolanaSignTransactionRpcResponse as SolanaSignTransactionRpcResponse,
    type SolanaSignTransactionRpcResponseData as SolanaSignTransactionRpcResponseData,
    type SolanaWalletDerivationStrategy as SolanaWalletDerivationStrategy,
    type SparkBalance as SparkBalance,
    type SparkClaimStaticDepositRpcInput as SparkClaimStaticDepositRpcInput,
    type SparkClaimStaticDepositRpcInputParams as SparkClaimStaticDepositRpcInputParams,
    type SparkClaimStaticDepositRpcResponse as SparkClaimStaticDepositRpcResponse,
    type SparkClaimStaticDepositRpcResponseData as SparkClaimStaticDepositRpcResponseData,
    type SparkCoopExitFeeQuote as SparkCoopExitFeeQuote,
    type SparkCoopExitRequest as SparkCoopExitRequest,
    type SparkCreateLightningInvoiceRpcInput as SparkCreateLightningInvoiceRpcInput,
    type SparkCreateLightningInvoiceRpcInputParams as SparkCreateLightningInvoiceRpcInputParams,
    type SparkCreateLightningInvoiceRpcResponse as SparkCreateLightningInvoiceRpcResponse,
    type SparkCurrencyAmount as SparkCurrencyAmount,
    type SparkExitSpeed as SparkExitSpeed,
    type SparkGetBalanceRpcInput as SparkGetBalanceRpcInput,
    type SparkGetBalanceRpcResponse as SparkGetBalanceRpcResponse,
    type SparkGetClaimStaticDepositQuoteRpcInput as SparkGetClaimStaticDepositQuoteRpcInput,
    type SparkGetClaimStaticDepositQuoteRpcInputParams as SparkGetClaimStaticDepositQuoteRpcInputParams,
    type SparkGetClaimStaticDepositQuoteRpcResponse as SparkGetClaimStaticDepositQuoteRpcResponse,
    type SparkGetClaimStaticDepositQuoteRpcResponseData as SparkGetClaimStaticDepositQuoteRpcResponseData,
    type SparkGetStaticDepositAddressRpcInput as SparkGetStaticDepositAddressRpcInput,
    type SparkGetStaticDepositAddressRpcResponse as SparkGetStaticDepositAddressRpcResponse,
    type SparkGetStaticDepositAddressRpcResponseData as SparkGetStaticDepositAddressRpcResponseData,
    type SparkGetWithdrawalFeeQuoteRpcInput as SparkGetWithdrawalFeeQuoteRpcInput,
    type SparkGetWithdrawalFeeQuoteRpcInputParams as SparkGetWithdrawalFeeQuoteRpcInputParams,
    type SparkGetWithdrawalFeeQuoteRpcResponse as SparkGetWithdrawalFeeQuoteRpcResponse,
    type SparkLightningFee as SparkLightningFee,
    type SparkLightningReceiveRequest as SparkLightningReceiveRequest,
    type SparkLightningSendRequest as SparkLightningSendRequest,
    type SparkNetwork as SparkNetwork,
    type SparkOutputSelectionStrategy as SparkOutputSelectionStrategy,
    type SparkPayLightningInvoiceRpcInput as SparkPayLightningInvoiceRpcInput,
    type SparkPayLightningInvoiceRpcInputParams as SparkPayLightningInvoiceRpcInputParams,
    type SparkPayLightningInvoiceRpcResponse as SparkPayLightningInvoiceRpcResponse,
    type SparkRpcInput as SparkRpcInput,
    type SparkRpcResponse as SparkRpcResponse,
    type SparkSignMessageWithIdentityKeyRpcInput as SparkSignMessageWithIdentityKeyRpcInput,
    type SparkSignMessageWithIdentityKeyRpcInputParams as SparkSignMessageWithIdentityKeyRpcInputParams,
    type SparkSignMessageWithIdentityKeyRpcResponse as SparkSignMessageWithIdentityKeyRpcResponse,
    type SparkSignMessageWithIdentityKeyRpcResponseData as SparkSignMessageWithIdentityKeyRpcResponseData,
    type SparkSigningKeyshare as SparkSigningKeyshare,
    type SparkTokenBalance as SparkTokenBalance,
    type SparkTransfer as SparkTransfer,
    type SparkTransferLeaf as SparkTransferLeaf,
    type SparkTransferRpcInput as SparkTransferRpcInput,
    type SparkTransferRpcInputParams as SparkTransferRpcInputParams,
    type SparkTransferRpcResponse as SparkTransferRpcResponse,
    type SparkTransferTokensRpcInput as SparkTransferTokensRpcInput,
    type SparkTransferTokensRpcInputParams as SparkTransferTokensRpcInputParams,
    type SparkTransferTokensRpcResponse as SparkTransferTokensRpcResponse,
    type SparkTransferTokensRpcResponseData as SparkTransferTokensRpcResponseData,
    type SparkUserTokenMetadata as SparkUserTokenMetadata,
    type SparkWalletLeaf as SparkWalletLeaf,
    type SparkWithdrawRpcInput as SparkWithdrawRpcInput,
    type SparkWithdrawRpcInputParams as SparkWithdrawRpcInputParams,
    type SparkWithdrawRpcResponse as SparkWithdrawRpcResponse,
    type SuiCommandName as SuiCommandName,
    type SwapSubmissionStatus as SwapSubmissionStatus,
    type TempoAaAuthorization as TempoAaAuthorization,
    type TempoCall as TempoCall,
    type TempoFeePayerSignature as TempoFeePayerSignature,
    type TokenOutput as TokenOutput,
    type TokenTransferDestination as TokenTransferDestination,
    type TokenTransferSource as TokenTransferSource,
    type TotalFeeConfigurationBps as TotalFeeConfigurationBps,
    type TransactionChainNameInput as TransactionChainNameInput,
    type TransactionDetail as TransactionDetail,
    type TransactionTokenAddressInput as TransactionTokenAddressInput,
    type TransferCustodyOptions as TransferCustodyOptions,
    type TransferInitiation as TransferInitiation,
    type TransferInitiationAttestations as TransferInitiationAttestations,
    type TransferInitiationChannel as TransferInitiationChannel,
    type TransferInitiationSubchannel as TransferInitiationSubchannel,
    type TransferQuoteRequestBody as TransferQuoteRequestBody,
    type TransferQuoteResponse as TransferQuoteResponse,
    type TransferReceivedTransactionDetail as TransferReceivedTransactionDetail,
    type TransferRequestBody as TransferRequestBody,
    type TransferScaAttestation as TransferScaAttestation,
    type TransferScaAuthFactor as TransferScaAuthFactor,
    type TransferScaAuthFactorCategory as TransferScaAuthFactorCategory,
    type TransferScaOutcome as TransferScaOutcome,
    type TransferSentTransactionDetail as TransferSentTransactionDetail,
    type TronContract as TronContract,
    type TronRawDataForSend as TronRawDataForSend,
    type TronRawDataForSign as TronRawDataForSign,
    type TronRpcInput as TronRpcInput,
    type TronRpcResponse as TronRpcResponse,
    type TronSendTransactionRpcInput as TronSendTransactionRpcInput,
    type TronSendTransactionRpcInputParams as TronSendTransactionRpcInputParams,
    type TronSendTransactionRpcResponse as TronSendTransactionRpcResponse,
    type TronSendTransactionRpcResponseData as TronSendTransactionRpcResponseData,
    type TronSignTransactionRpcInput as TronSignTransactionRpcInput,
    type TronSignTransactionRpcInputParams as TronSignTransactionRpcInputParams,
    type TronSignTransactionRpcResponse as TronSignTransactionRpcResponse,
    type TronSignTransactionRpcResponseData as TronSignTransactionRpcResponseData,
    type TronTransferContract as TronTransferContract,
    type TronTriggerSmartContract as TronTriggerSmartContract,
    type TypedDataDomainInputParams as TypedDataDomainInputParams,
    type TypedDataTypeFieldInput as TypedDataTypeFieldInput,
    type TypedDataTypesInputParams as TypedDataTypesInputParams,
    type UnsignedEthereumTransaction as UnsignedEthereumTransaction,
    type UnsignedStandardEthereumTransaction as UnsignedStandardEthereumTransaction,
    type UnsignedTempoTransaction as UnsignedTempoTransaction,
    type UserOperationInput as UserOperationInput,
    type UserSigningKeyBinding as UserSigningKeyBinding,
    type Wallet as Wallet,
    type WalletActionNonce as WalletActionNonce,
    type WalletAdditionalSigner as WalletAdditionalSigner,
    type WalletAdditionalSignerItem as WalletAdditionalSignerItem,
    type WalletAPIRegisterAuthorizationKeyInput as WalletAPIRegisterAuthorizationKeyInput,
    type WalletAPIRevokeAuthorizationKeyInput as WalletAPIRevokeAuthorizationKeyInput,
    type WalletAsset as WalletAsset,
    type WalletAssetChainNameInput as WalletAssetChainNameInput,
    type WalletAuthenticateBoundEncryptedRequestBody as WalletAuthenticateBoundEncryptedRequestBody,
    type WalletAuthenticateBoundRequestBody as WalletAuthenticateBoundRequestBody,
    type WalletAuthenticateBoundUnencryptedRequestBody as WalletAuthenticateBoundUnencryptedRequestBody,
    type WalletAuthenticateIntentsResponse as WalletAuthenticateIntentsResponse,
    type WalletAuthenticateRequestBody as WalletAuthenticateRequestBody,
    type WalletAuthenticateWithJwtResponse as WalletAuthenticateWithJwtResponse,
    type WalletAuthorizationHeaders as WalletAuthorizationHeaders,
    type WalletAutomationAttachmentListResponse as WalletAutomationAttachmentListResponse,
    type WalletAutomationAttachmentResponse as WalletAutomationAttachmentResponse,
    type WalletBatchCreateInput as WalletBatchCreateInput,
    type WalletBatchCreateResponse as WalletBatchCreateResponse,
    type WalletBatchCreateResult as WalletBatchCreateResult,
    type WalletBatchItemInput as WalletBatchItemInput,
    type WalletChainType as WalletChainType,
    type WalletCreateWalletsWithRecoveryResponse as WalletCreateWalletsWithRecoveryResponse,
    type WalletCustodian as WalletCustodian,
    type WalletEntity as WalletEntity,
    type WalletEntityAssignmentRequestBody as WalletEntityAssignmentRequestBody,
    type WalletEntityAssignmentResponse as WalletEntityAssignmentResponse,
    type WalletEntityType as WalletEntityType,
    type WalletEntropyType as WalletEntropyType,
    type WalletEthereumAsset as WalletEthereumAsset,
    type WalletExportRequestBody as WalletExportRequestBody,
    type WalletExportResponseBody as WalletExportResponseBody,
    type WalletImportInitResponse as WalletImportInitResponse,
    type WalletImportSupportedChains as WalletImportSupportedChains,
    type WalletImportSupportedEntropyTypes as WalletImportSupportedEntropyTypes,
    type WalletRevokeResponse as WalletRevokeResponse,
    type WalletRpcRequestBody as WalletRpcRequestBody,
    type WalletRpcResponse as WalletRpcResponse,
    type WalletSolanaAsset as WalletSolanaAsset,
    type WalletTronAsset as WalletTronAsset,
    type WalletUpdateRequestBody as WalletUpdateRequestBody,
    type XrplRpcInput as XrplRpcInput,
    type XrplRpcResponse as XrplRpcResponse,
    type XrplSignTransactionRpcInput as XrplSignTransactionRpcInput,
    type XrplSignTransactionRpcInputParams as XrplSignTransactionRpcInputParams,
    type XrplSignTransactionRpcResponse as XrplSignTransactionRpcResponse,
    type XrplSignTransactionRpcResponseData as XrplSignTransactionRpcResponseData,
    type WalletInitImportResponse as WalletInitImportResponse,
    type WalletsCursor as WalletsCursor,
    type WalletCreateParams as WalletCreateParams,
    type WalletListParams as WalletListParams,
    type WalletAttachAutomationsParams as WalletAttachAutomationsParams,
    type WalletDetachAutomationsParams as WalletDetachAutomationsParams,
    type WalletExportParams as WalletExportParams,
    type WalletInitImportParams as WalletInitImportParams,
    type WalletRawSignParams as WalletRawSignParams,
    type WalletRpcParams as WalletRpcParams,
    type WalletSubmitImportParams as WalletSubmitImportParams,
    type WalletTransferParams as WalletTransferParams,
    type WalletUpdateParams as WalletUpdateParams,
    type WalletAssignEntityParams as WalletAssignEntityParams,
    type WalletAuthenticateWithJwtParams as WalletAuthenticateWithJwtParams,
    type WalletCreateBatchParams as WalletCreateBatchParams,
    type WalletCreateWalletsWithRecoveryParams as WalletCreateWalletsWithRecoveryParams,
    type WalletGetParams as WalletGetParams,
    type WalletGetWalletByAddressParams as WalletGetWalletByAddressParams,
  };

  export {
    Webhooks as Webhooks,
    type BlockInfo as BlockInfo,
    type BridgeCryptoDepositMetadata as BridgeCryptoDepositMetadata,
    type BridgeCryptoTransferMetadata as BridgeCryptoTransferMetadata,
    type BridgeFiatDepositMetadata as BridgeFiatDepositMetadata,
    type BridgeFiatTransferMetadata as BridgeFiatTransferMetadata,
    type BridgeMetadata as BridgeMetadata,
    type BridgeRefundMetadata as BridgeRefundMetadata,
    type BridgeStaticMemoDepositMetadata as BridgeStaticMemoDepositMetadata,
    type BridgeTransferRefundMetadata as BridgeTransferRefundMetadata,
    type DepositCompletedData as DepositCompletedData,
    type DepositCompletedDestination as DepositCompletedDestination,
    type DepositFailedData as DepositFailedData,
    type DepositMetadata as DepositMetadata,
    type DepositStartedData as DepositStartedData,
    type DepositStartedDestination as DepositStartedDestination,
    type DepositStartedSource as DepositStartedSource,
    type FiatDepositCurrency as FiatDepositCurrency,
    type FundsDepositedWebhookPayload as FundsDepositedWebhookPayload,
    type FundsWithdrawnWebhookPayload as FundsWithdrawnWebhookPayload,
    type IntentAuthorizedWebhookPayload as IntentAuthorizedWebhookPayload,
    type IntentCreatedWebhookPayload as IntentCreatedWebhookPayload,
    type IntentExecutedWebhookPayload as IntentExecutedWebhookPayload,
    type IntentFailedWebhookPayload as IntentFailedWebhookPayload,
    type IntentRejectedWebhookPayload as IntentRejectedWebhookPayload,
    type KrakenEmbedCustomOrderCancelledWebhookPayload as KrakenEmbedCustomOrderCancelledWebhookPayload,
    type KrakenEmbedCustomOrderExecutedWebhookPayload as KrakenEmbedCustomOrderExecutedWebhookPayload,
    type KrakenEmbedCustomOrderExecutionFailedWebhookPayload as KrakenEmbedCustomOrderExecutionFailedWebhookPayload,
    type KrakenEmbedQuoteCancelledWebhookPayload as KrakenEmbedQuoteCancelledWebhookPayload,
    type KrakenEmbedQuoteExecutedWebhookPayload as KrakenEmbedQuoteExecutedWebhookPayload,
    type KrakenEmbedQuoteExecutionFailedWebhookPayload as KrakenEmbedQuoteExecutionFailedWebhookPayload,
    type KrakenEmbedUserClosedWebhookPayload as KrakenEmbedUserClosedWebhookPayload,
    type KrakenEmbedUserDisabledWebhookPayload as KrakenEmbedUserDisabledWebhookPayload,
    type KrakenEmbedUserVerifiedWebhookPayload as KrakenEmbedUserVerifiedWebhookPayload,
    type MfaDisabledWebhookPayload as MfaDisabledWebhookPayload,
    type MfaEnabledWebhookPayload as MfaEnabledWebhookPayload,
    type OrganizationKYBUpdatedData as OrganizationKYBUpdatedData,
    type OrganizationKYBUpdatedKYBData as OrganizationKYBUpdatedKYBData,
    type OrganizationKYBUpdatedTosData as OrganizationKYBUpdatedTosData,
    type PrivateKeyExportWebhookPayload as PrivateKeyExportWebhookPayload,
    type RefundDetails as RefundDetails,
    type RefundMetadata as RefundMetadata,
    type RelayRefundDetails as RelayRefundDetails,
    type SeedPhraseExportWebhookPayload as SeedPhraseExportWebhookPayload,
    type TmmfWalletUpdatedWebhookPayload as TmmfWalletUpdatedWebhookPayload,
    type TransactionBroadcastedWebhookPayload as TransactionBroadcastedWebhookPayload,
    type TransactionConfirmedWebhookPayload as TransactionConfirmedWebhookPayload,
    type TransactionExecutionRevertedWebhookPayload as TransactionExecutionRevertedWebhookPayload,
    type TransactionFailedWebhookPayload as TransactionFailedWebhookPayload,
    type TransactionProviderErrorWebhookPayload as TransactionProviderErrorWebhookPayload,
    type TransactionReplacedWebhookPayload as TransactionReplacedWebhookPayload,
    type TransactionStillPendingWebhookPayload as TransactionStillPendingWebhookPayload,
    type UsageAtaDepositRecordedWebhookPayload as UsageAtaDepositRecordedWebhookPayload,
    type UsageGasSponsorshipRecordedWebhookPayload as UsageGasSponsorshipRecordedWebhookPayload,
    type UsageSourceType as UsageSourceType,
    type UsageSwapProviderFeeRecordedWebhookPayload as UsageSwapProviderFeeRecordedWebhookPayload,
    type UserAuthenticatedWebhookPayload as UserAuthenticatedWebhookPayload,
    type UserCreatedWebhookPayload as UserCreatedWebhookPayload,
    type UserDeletedWebhookPayload as UserDeletedWebhookPayload,
    type UserKYCUpdatedData as UserKYCUpdatedData,
    type UserKYCUpdatedKYCData as UserKYCUpdatedKYCData,
    type UserKYCUpdatedTosData as UserKYCUpdatedTosData,
    type UserLinkedAccountWebhookPayload as UserLinkedAccountWebhookPayload,
    type UserOperationCompletedWebhookPayload as UserOperationCompletedWebhookPayload,
    type UserReference as UserReference,
    type UserTransferredAccountWebhookPayload as UserTransferredAccountWebhookPayload,
    type UserUnlinkedAccountWebhookPayload as UserUnlinkedAccountWebhookPayload,
    type UserUpdatedAccountWebhookPayload as UserUpdatedAccountWebhookPayload,
    type UserWalletCreatedWebhookPayload as UserWalletCreatedWebhookPayload,
    type WalletActionEarnDepositCreatedWebhookPayload as WalletActionEarnDepositCreatedWebhookPayload,
    type WalletActionEarnDepositFailedWebhookPayload as WalletActionEarnDepositFailedWebhookPayload,
    type WalletActionEarnDepositRejectedWebhookPayload as WalletActionEarnDepositRejectedWebhookPayload,
    type WalletActionEarnDepositSucceededWebhookPayload as WalletActionEarnDepositSucceededWebhookPayload,
    type WalletActionEarnFeeCollectCreatedWebhookPayload as WalletActionEarnFeeCollectCreatedWebhookPayload,
    type WalletActionEarnFeeCollectFailedWebhookPayload as WalletActionEarnFeeCollectFailedWebhookPayload,
    type WalletActionEarnFeeCollectRejectedWebhookPayload as WalletActionEarnFeeCollectRejectedWebhookPayload,
    type WalletActionEarnFeeCollectSucceededWebhookPayload as WalletActionEarnFeeCollectSucceededWebhookPayload,
    type WalletActionEarnIncentiveClaimCreatedWebhookPayload as WalletActionEarnIncentiveClaimCreatedWebhookPayload,
    type WalletActionEarnIncentiveClaimFailedWebhookPayload as WalletActionEarnIncentiveClaimFailedWebhookPayload,
    type WalletActionEarnIncentiveClaimRejectedWebhookPayload as WalletActionEarnIncentiveClaimRejectedWebhookPayload,
    type WalletActionEarnIncentiveClaimSucceededWebhookPayload as WalletActionEarnIncentiveClaimSucceededWebhookPayload,
    type WalletActionEarnWithdrawCreatedWebhookPayload as WalletActionEarnWithdrawCreatedWebhookPayload,
    type WalletActionEarnWithdrawFailedWebhookPayload as WalletActionEarnWithdrawFailedWebhookPayload,
    type WalletActionEarnWithdrawRejectedWebhookPayload as WalletActionEarnWithdrawRejectedWebhookPayload,
    type WalletActionEarnWithdrawSucceededWebhookPayload as WalletActionEarnWithdrawSucceededWebhookPayload,
    type WalletActionPayoutCreatedWebhookPayload as WalletActionPayoutCreatedWebhookPayload,
    type WalletActionPayoutFailedWebhookPayload as WalletActionPayoutFailedWebhookPayload,
    type WalletActionPayoutRejectedWebhookPayload as WalletActionPayoutRejectedWebhookPayload,
    type WalletActionPayoutSucceededWebhookPayload as WalletActionPayoutSucceededWebhookPayload,
    type WalletActionSwapCreatedWebhookPayload as WalletActionSwapCreatedWebhookPayload,
    type WalletActionSwapFailedWebhookPayload as WalletActionSwapFailedWebhookPayload,
    type WalletActionSwapRejectedWebhookPayload as WalletActionSwapRejectedWebhookPayload,
    type WalletActionSwapSucceededWebhookPayload as WalletActionSwapSucceededWebhookPayload,
    type WalletActionTmmfDepositCreatedWebhookPayload as WalletActionTmmfDepositCreatedWebhookPayload,
    type WalletActionTmmfDepositFailedWebhookPayload as WalletActionTmmfDepositFailedWebhookPayload,
    type WalletActionTmmfDepositRejectedWebhookPayload as WalletActionTmmfDepositRejectedWebhookPayload,
    type WalletActionTmmfDepositSucceededWebhookPayload as WalletActionTmmfDepositSucceededWebhookPayload,
    type WalletActionTmmfWithdrawCreatedWebhookPayload as WalletActionTmmfWithdrawCreatedWebhookPayload,
    type WalletActionTmmfWithdrawFailedWebhookPayload as WalletActionTmmfWithdrawFailedWebhookPayload,
    type WalletActionTmmfWithdrawRejectedWebhookPayload as WalletActionTmmfWithdrawRejectedWebhookPayload,
    type WalletActionTmmfWithdrawSucceededWebhookPayload as WalletActionTmmfWithdrawSucceededWebhookPayload,
    type WalletActionTransferCreatedWebhookPayload as WalletActionTransferCreatedWebhookPayload,
    type WalletActionTransferFailedWebhookPayload as WalletActionTransferFailedWebhookPayload,
    type WalletActionTransferRejectedWebhookPayload as WalletActionTransferRejectedWebhookPayload,
    type WalletActionTransferSucceededWebhookPayload as WalletActionTransferSucceededWebhookPayload,
    type WalletArchivedWebhookPayload as WalletArchivedWebhookPayload,
    type WalletAutomationSubmittedWebhookPayload as WalletAutomationSubmittedWebhookPayload,
    type WalletFundsAsset as WalletFundsAsset,
    type WalletFundsBtknAsset as WalletFundsBtknAsset,
    type WalletFundsErc20Asset as WalletFundsErc20Asset,
    type WalletFundsNativeTokenAsset as WalletFundsNativeTokenAsset,
    type WalletFundsSacAsset as WalletFundsSacAsset,
    type WalletFundsSplAsset as WalletFundsSplAsset,
    type WalletFundsTrc20Asset as WalletFundsTrc20Asset,
    type WalletRecoveredWebhookPayload as WalletRecoveredWebhookPayload,
    type WalletRecoverySetupMethod as WalletRecoverySetupMethod,
    type WalletRecoverySetupWebhookPayload as WalletRecoverySetupWebhookPayload,
    type WalletRestoredWebhookPayload as WalletRestoredWebhookPayload,
    type WebhookPayload as WebhookPayload,
    type YieldClaimConfirmedWebhookPayload as YieldClaimConfirmedWebhookPayload,
    type YieldClaimReward as YieldClaimReward,
    type YieldDepositConfirmedWebhookPayload as YieldDepositConfirmedWebhookPayload,
    type YieldWithdrawConfirmedWebhookPayload as YieldWithdrawConfirmedWebhookPayload,
    type OrganizationKYBUpdatedWebhookEvent as OrganizationKYBUpdatedWebhookEvent,
    type UserKYCUpdatedWebhookEvent as UserKYCUpdatedWebhookEvent,
    type WalletDepositAccountDepositCompletedWebhookEvent as WalletDepositAccountDepositCompletedWebhookEvent,
    type WalletDepositAccountDepositFailedWebhookEvent as WalletDepositAccountDepositFailedWebhookEvent,
    type WalletDepositAccountDepositStartedWebhookEvent as WalletDepositAccountDepositStartedWebhookEvent,
    type UnsafeUnwrapWebhookEvent as UnsafeUnwrapWebhookEvent,
  };

  export {
    Accounts as Accounts,
    type AccountBalanceParams as AccountBalanceParams,
    type AccountBalanceResponse as AccountBalanceResponse,
    type AccountDisplayName as AccountDisplayName,
    type AccountResponse as AccountResponse,
    type AccountWallet as AccountWallet,
    type AccountWalletChainType as AccountWalletChainType,
    type AccountWalletConfigurationItem as AccountWalletConfigurationItem,
    type AccountWalletIDs as AccountWalletIDs,
    type AccountWalletsConfiguration as AccountWalletsConfiguration,
    type AccountsDashboardListResponse as AccountsDashboardListResponse,
    type AccountsListResponse as AccountsListResponse,
    type AssetAccountWithBalance as AssetAccountWithBalance,
    type BalanceAsset as BalanceAsset,
    type BalanceAssetByChain as BalanceAssetByChain,
    type BalanceResponse as BalanceResponse,
    type ChainTestnetMode as ChainTestnetMode,
    type CreateAccountFromWalletIDsInput as CreateAccountFromWalletIDsInput,
    type CreateAccountFromWalletsConfigurationInput as CreateAccountFromWalletsConfigurationInput,
    type CreateAccountInput as CreateAccountInput,
    type UpdateAccountFromWalletIDsInput as UpdateAccountFromWalletIDsInput,
    type UpdateAccountFromWalletsConfigurationInput as UpdateAccountFromWalletsConfigurationInput,
    type UpdateAccountInput as UpdateAccountInput,
  };

  export {
    Aggregations as Aggregations,
    type Aggregation as Aggregation,
    type AggregationGroupBy as AggregationGroupBy,
    type AggregationInput as AggregationInput,
    type AggregationMethod as AggregationMethod,
    type AggregationMetric as AggregationMetric,
    type AggregationWindow as AggregationWindow,
    type RollingAggregationWindow as RollingAggregationWindow,
  };

  export {
    EmbeddedWallets as EmbeddedWallets,
    type AlchemyPaymasterContext as AlchemyPaymasterContext,
    type EmbeddedWalletCreationInput as EmbeddedWalletCreationInput,
    type ICloudClientType as ICloudClientType,
    type OAuthAuthenticateRecoveryResponse as OAuthAuthenticateRecoveryResponse,
    type OAuthCallbackICloudExpoInput as OAuthCallbackICloudExpoInput,
    type OAuthInitICloudRecoveryInput as OAuthInitICloudRecoveryInput,
    type OAuthInitRecoveryInput as OAuthInitRecoveryInput,
    type RecoveryConfigurationICloudInput as RecoveryConfigurationICloudInput,
    type RecoveryConfigurationICloudResponse as RecoveryConfigurationICloudResponse,
    type RecoveryKeyMaterialInput as RecoveryKeyMaterialInput,
    type RecoveryKeyMaterialResponse as RecoveryKeyMaterialResponse,
    type RecoveryType as RecoveryType,
    type SmartWalletConfiguration as SmartWalletConfiguration,
    type SmartWalletConfigurationDisabled as SmartWalletConfigurationDisabled,
    type SmartWalletConfigurationEnabled as SmartWalletConfigurationEnabled,
    type SmartWalletConfigurationInput as SmartWalletConfigurationInput,
    type SmartWalletConfigurationInputEnabled as SmartWalletConfigurationInputEnabled,
    type SmartWalletNetworkConfiguration as SmartWalletNetworkConfiguration,
    type SmartWalletNetworkConfigurationInput as SmartWalletNetworkConfigurationInput,
    type SmartWalletType as SmartWalletType,
    type WalletCreationAdditionalSignerItem as WalletCreationAdditionalSignerItem,
    type WalletCreationInput as WalletCreationInput,
  };

  export { Analytics as Analytics, type AnalyticsEventInput as AnalyticsEventInput };

  export {
    ClientAuth as ClientAuth,
    type AuthenticateJwtInput as AuthenticateJwtInput,
    type AuthenticateMode as AuthenticateMode,
    type AuthenticateModeOption as AuthenticateModeOption,
    type AuthenticateSiweInput as AuthenticateSiweInput,
    type AuthenticateSiwsInput as AuthenticateSiwsInput,
    type BridgeBrlFiatVirtualAccountDepositInstructions as BridgeBrlFiatVirtualAccountDepositInstructions,
    type BridgeDestinationAsset as BridgeDestinationAsset,
    type BridgeEurFiatVirtualAccountDepositInstructions as BridgeEurFiatVirtualAccountDepositInstructions,
    type BridgeFiatVirtualAccountDepositInstructions as BridgeFiatVirtualAccountDepositInstructions,
    type BridgeFiatVirtualAccountDestination as BridgeFiatVirtualAccountDestination,
    type BridgeFiatVirtualAccountRequest as BridgeFiatVirtualAccountRequest,
    type BridgeFiatVirtualAccountResponse as BridgeFiatVirtualAccountResponse,
    type BridgeFiatVirtualAccountSource as BridgeFiatVirtualAccountSource,
    type BridgeGbpFiatVirtualAccountDepositInstructions as BridgeGbpFiatVirtualAccountDepositInstructions,
    type BridgeMxnFiatVirtualAccountDepositInstructions as BridgeMxnFiatVirtualAccountDepositInstructions,
    type BridgeOnrampProvider as BridgeOnrampProvider,
    type BridgeSandboxFiatVirtualAccountRequest as BridgeSandboxFiatVirtualAccountRequest,
    type BridgeSandboxFiatVirtualAccountResponse as BridgeSandboxFiatVirtualAccountResponse,
    type BridgeSourceAsset as BridgeSourceAsset,
    type BridgeUsdFiatVirtualAccountDepositInstructions as BridgeUsdFiatVirtualAccountDepositInstructions,
    type BridgeUsdFiatVirtualAccountDepositPaymentRail as BridgeUsdFiatVirtualAccountDepositPaymentRail,
    type CustomJwtAuthenticateRequestBody as CustomJwtAuthenticateRequestBody,
    type CustomJwtLinkRequestBody as CustomJwtLinkRequestBody,
    type CustomOAuthProviderID as CustomOAuthProviderID,
    type DeviceVerifyAction as DeviceVerifyAction,
    type DeviceVerifyRequestBody as DeviceVerifyRequestBody,
    type DeviceVerifyResponse as DeviceVerifyResponse,
    type ExternalOAuthProviderID as ExternalOAuthProviderID,
    type FarcasterAuthenticateInput as FarcasterAuthenticateInput,
    type FarcasterAuthenticateRequestBody as FarcasterAuthenticateRequestBody,
    type FarcasterConnectInitResponse as FarcasterConnectInitResponse,
    type FarcasterConnectInitResponseBody as FarcasterConnectInitResponseBody,
    type FarcasterConnectStatusCompletedResponse as FarcasterConnectStatusCompletedResponse,
    type FarcasterConnectStatusCompletedResponseBody as FarcasterConnectStatusCompletedResponseBody,
    type FarcasterConnectStatusPendingResponse as FarcasterConnectStatusPendingResponse,
    type FarcasterConnectStatusPendingResponseBody as FarcasterConnectStatusPendingResponseBody,
    type FarcasterInitInput as FarcasterInitInput,
    type FarcasterInitRequestBody as FarcasterInitRequestBody,
    type FarcasterLinkInput as FarcasterLinkInput,
    type FarcasterLinkRequestBody as FarcasterLinkRequestBody,
    type FarcasterSignerApproved as FarcasterSignerApproved,
    type FarcasterSignerInitPendingApproval as FarcasterSignerInitPendingApproval,
    type FarcasterSignerInitRequestBody as FarcasterSignerInitRequestBody,
    type FarcasterSignerInitResponseBody as FarcasterSignerInitResponseBody,
    type FarcasterSignerRevoked as FarcasterSignerRevoked,
    type FarcasterSignerStatusPendingApproval as FarcasterSignerStatusPendingApproval,
    type FarcasterSignerStatusResponseBody as FarcasterSignerStatusResponseBody,
    type FarcasterUnlinkInput as FarcasterUnlinkInput,
    type FarcasterUnlinkRequestBody as FarcasterUnlinkRequestBody,
    type FarcasterV2AuthenticateInput as FarcasterV2AuthenticateInput,
    type FarcasterV2AuthenticateRequestBody as FarcasterV2AuthenticateRequestBody,
    type FarcasterV2InitInput as FarcasterV2InitInput,
    type FarcasterV2InitRequestBody as FarcasterV2InitRequestBody,
    type FarcasterV2InitResponse as FarcasterV2InitResponse,
    type FarcasterV2InitResponseBody as FarcasterV2InitResponseBody,
    type FiatVirtualAccountRequest as FiatVirtualAccountRequest,
    type FiatVirtualAccountResponse as FiatVirtualAccountResponse,
    type GuestAuthenticateRequestBody as GuestAuthenticateRequestBody,
    type LinkJwtInput as LinkJwtInput,
    type MfaEmailEnrollRequestBody as MfaEmailEnrollRequestBody,
    type MfaEmailInitEnrollInput as MfaEmailInitEnrollInput,
    type MfaEmailInitRequestBody as MfaEmailInitRequestBody,
    type MfaEmailInitVerifyInput as MfaEmailInitVerifyInput,
    type MfaEmailVerifyRequestBody as MfaEmailVerifyRequestBody,
    type MfaEnrollResponseBody as MfaEnrollResponseBody,
    type MfaPasskeyEnrollmentRequestBody as MfaPasskeyEnrollmentRequestBody,
    type MfaPasskeyInitRequestBody as MfaPasskeyInitRequestBody,
    type MfaPasskeyInitResponseBody as MfaPasskeyInitResponseBody,
    type MfaPasskeyVerifyRequestBody as MfaPasskeyVerifyRequestBody,
    type MfaSMSEnrollRequestBody as MfaSMSEnrollRequestBody,
    type MfaSMSInitEnrollInput as MfaSMSInitEnrollInput,
    type MfaSMSInitRequestBody as MfaSMSInitRequestBody,
    type MfaSMSInitVerifyInput as MfaSMSInitVerifyInput,
    type MfaSMSVerifyRequestBody as MfaSMSVerifyRequestBody,
    type MfaTotpInitResponseBody as MfaTotpInitResponseBody,
    type MfaTotpInput as MfaTotpInput,
    type MfaVerifyResponseBody as MfaVerifyResponseBody,
    type OAuthAuthenticateRequestBody as OAuthAuthenticateRequestBody,
    type OAuthAuthorizationCodeRequestBody as OAuthAuthorizationCodeRequestBody,
    type OAuthCodeType as OAuthCodeType,
    type OAuthInitRequestBody as OAuthInitRequestBody,
    type OAuthInitResponseBody as OAuthInitResponseBody,
    type OAuthLinkRequestBody as OAuthLinkRequestBody,
    type OAuthLinkResponseBody as OAuthLinkResponseBody,
    type OAuthProviderID as OAuthProviderID,
    type OAuthTokenAuthorizationCodeRequestBody as OAuthTokenAuthorizationCodeRequestBody,
    type OAuthTokenDeviceCodePendingError as OAuthTokenDeviceCodePendingError,
    type OAuthTokenDeviceCodePendingErrorCode as OAuthTokenDeviceCodePendingErrorCode,
    type OAuthTokenDeviceCodeRequestBody as OAuthTokenDeviceCodeRequestBody,
    type OAuthTokenGrantType as OAuthTokenGrantType,
    type OAuthTokenRefreshTokenRequestBody as OAuthTokenRefreshTokenRequestBody,
    type OAuthTokenRequestBody as OAuthTokenRequestBody,
    type OAuthTokenSuccessResponse as OAuthTokenSuccessResponse,
    type OAuthTransferNativeSDKRequestBody as OAuthTransferNativeSDKRequestBody,
    type OAuthTransferRequestBody as OAuthTransferRequestBody,
    type OAuthTransferUserInfo as OAuthTransferUserInfo,
    type OAuthTransferUserInfoMeta as OAuthTransferUserInfoMeta,
    type OAuthTransferWebSDKRequestBody as OAuthTransferWebSDKRequestBody,
    type OAuthUnlinkRequestBody as OAuthUnlinkRequestBody,
    type OAuthVerifyRequestBody as OAuthVerifyRequestBody,
    type OAuthVerifyResponseBody as OAuthVerifyResponseBody,
    type OnrampProvider as OnrampProvider,
    type OptionalRefreshTokenInput as OptionalRefreshTokenInput,
    type PasskeyAssertionResponse as PasskeyAssertionResponse,
    type PasskeyAttestationResponse as PasskeyAttestationResponse,
    type PasskeyAuthenticateInput as PasskeyAuthenticateInput,
    type PasskeyAuthenticatorEnrollmentOptions as PasskeyAuthenticatorEnrollmentOptions,
    type PasskeyAuthenticatorEnrollmentResponse as PasskeyAuthenticatorEnrollmentResponse,
    type PasskeyAuthenticatorSelection as PasskeyAuthenticatorSelection,
    type PasskeyAuthenticatorVerifyOptions as PasskeyAuthenticatorVerifyOptions,
    type PasskeyAuthenticatorVerifyResponse as PasskeyAuthenticatorVerifyResponse,
    type PasskeyClientExtensionResults as PasskeyClientExtensionResults,
    type PasskeyCredPropsResult as PasskeyCredPropsResult,
    type PasskeyCredentialDescriptor as PasskeyCredentialDescriptor,
    type PasskeyEnrollmentExtensions as PasskeyEnrollmentExtensions,
    type PasskeyInitInput as PasskeyInitInput,
    type PasskeyLinkInput as PasskeyLinkInput,
    type PasskeyPubKeyCredParam as PasskeyPubKeyCredParam,
    type PasskeyRegisterInput as PasskeyRegisterInput,
    type PasskeyRelyingParty as PasskeyRelyingParty,
    type PasskeyUser as PasskeyUser,
    type PasskeyVerifyExtensions as PasskeyVerifyExtensions,
    type PasswordlessAuthenticateRequestBody as PasswordlessAuthenticateRequestBody,
    type PasswordlessInitRequestBody as PasswordlessInitRequestBody,
    type PasswordlessLinkRequestBody as PasswordlessLinkRequestBody,
    type PasswordlessSMSAuthenticateRequestBody as PasswordlessSMSAuthenticateRequestBody,
    type PasswordlessSMSInitRequestBody as PasswordlessSMSInitRequestBody,
    type PasswordlessSMSLinkRequestBody as PasswordlessSMSLinkRequestBody,
    type PasswordlessSMSTransferRequestBody as PasswordlessSMSTransferRequestBody,
    type PasswordlessSMSUnlinkRequestBody as PasswordlessSMSUnlinkRequestBody,
    type PasswordlessSMSUpdateRequestBody as PasswordlessSMSUpdateRequestBody,
    type PasswordlessTransferRequestBody as PasswordlessTransferRequestBody,
    type PasswordlessUnlinkRequestBody as PasswordlessUnlinkRequestBody,
    type PasswordlessUpdateRequestBody as PasswordlessUpdateRequestBody,
    type PrivyOAuthProviderID as PrivyOAuthProviderID,
    type ResponsePasskeyInitAuthenticate as ResponsePasskeyInitAuthenticate,
    type ResponsePasskeyInitLink as ResponsePasskeyInitLink,
    type ResponsePasskeyInitRegister as ResponsePasskeyInitRegister,
    type SiweAddressInput as SiweAddressInput,
    type SiweAuthenticateRequestBody as SiweAuthenticateRequestBody,
    type SiweInitInput as SiweInitInput,
    type SiweInitRequestBody as SiweInitRequestBody,
    type SiweInitResponseBody as SiweInitResponseBody,
    type SiweInput as SiweInput,
    type SiweLinkRequestBody as SiweLinkRequestBody,
    type SiweLinkSmartWalletRequestBody as SiweLinkSmartWalletRequestBody,
    type SiweNonce as SiweNonce,
    type SiweUnlinkRequestBody as SiweUnlinkRequestBody,
    type SiwsAddressInput as SiwsAddressInput,
    type SiwsAuthenticateRequestBody as SiwsAuthenticateRequestBody,
    type SiwsInitInput as SiwsInitInput,
    type SiwsInitRequestBody as SiwsInitRequestBody,
    type SiwsInitResponseBody as SiwsInitResponseBody,
    type SiwsInput as SiwsInput,
    type SiwsLinkRequestBody as SiwsLinkRequestBody,
    type SiwsMessageType as SiwsMessageType,
    type SiwsNonce as SiwsNonce,
    type SiwsUnlinkRequestBody as SiwsUnlinkRequestBody,
    type SmartWalletSiweInput as SmartWalletSiweInput,
    type TelegramAuthResult as TelegramAuthResult,
    type TelegramAuthenticateInput as TelegramAuthenticateInput,
    type TelegramAuthenticateRequestBody as TelegramAuthenticateRequestBody,
    type TelegramLinkRequestBody as TelegramLinkRequestBody,
    type TelegramUnlinkInput as TelegramUnlinkInput,
    type TelegramUnlinkRequestBody as TelegramUnlinkRequestBody,
    type TelegramWebAppData as TelegramWebAppData,
    type TransferFarcasterInput as TransferFarcasterInput,
    type TransferSiweInput as TransferSiweInput,
    type TransferSiwsInput as TransferSiwsInput,
    type TransferTelegramInput as TransferTelegramInput,
    type UnlinkPasskeyInput as UnlinkPasskeyInput,
  };

  export {
    Shared as Shared,
    type BitcoinAddress as BitcoinAddress,
    type BitcoinCaip2 as BitcoinCaip2,
    type Bps as Bps,
    type CurrencyAmount as CurrencyAmount,
    type IntegrationEnvironment as IntegrationEnvironment,
    type EvmAddress as EvmAddress,
    type EvmCaip2 as EvmCaip2,
    type EvmChecksumAddress as EvmChecksumAddress,
    type HyperliquidTokenAddress as HyperliquidTokenAddress,
    type KeyQuorumID as KeyQuorumID,
    type OrchestrationProvider as OrchestrationProvider,
    type OwnerIDInput as OwnerIDInput,
    type OwnerInput as OwnerInput,
    type OwnerInputPublicKey as OwnerInputPublicKey,
    type OwnerInputUser as OwnerInputUser,
    type P256PublicKey as P256PublicKey,
    type PolicyID as PolicyID,
    type SolanaAddress as SolanaAddress,
    type SolanaCaip2 as SolanaCaip2,
    type StellarAddress as StellarAddress,
    type SuccessResponse as SuccessResponse,
    type TokenIdentifier as TokenIdentifier,
    type TronAddress as TronAddress,
    type TronCaip2 as TronCaip2,
    type TronHexAddress as TronHexAddress,
  };

  export {
    Fiat as Fiat,
    type BridgeCreateExternalFiatAccountRequestBody as BridgeCreateExternalFiatAccountRequestBody,
    type BridgeCreateFiatDepositAccountRequestBody as BridgeCreateFiatDepositAccountRequestBody,
    type BridgeExternalFiatAccount as BridgeExternalFiatAccount,
    type BridgeFiatDepositAccount as BridgeFiatDepositAccount,
    type BridgeOrganizationExternalFiatAccount as BridgeOrganizationExternalFiatAccount,
    type CreateExternalFiatAccountRequestBody as CreateExternalFiatAccountRequestBody,
    type CreateFiatDepositAccountRequestBody as CreateFiatDepositAccountRequestBody,
    type CreateFiatDepositAccountSource as CreateFiatDepositAccountSource,
    type CreatePayoutRequestBody as CreatePayoutRequestBody,
    type DepositTravelRule as DepositTravelRule,
    type DeveloperFeePercent as DeveloperFeePercent,
    type ExternalFiatAccount as ExternalFiatAccount,
    type ExternalFiatAccountAddress as ExternalFiatAccountAddress,
    type ExternalFiatAccountBusinessOwner as ExternalFiatAccountBusinessOwner,
    type ExternalFiatAccountClabeData as ExternalFiatAccountClabeData,
    type ExternalFiatAccountData as ExternalFiatAccountData,
    type ExternalFiatAccountGBData as ExternalFiatAccountGBData,
    type ExternalFiatAccountIbanData as ExternalFiatAccountIbanData,
    type ExternalFiatAccountIndividualOwner as ExternalFiatAccountIndividualOwner,
    type ExternalFiatAccountOwner as ExternalFiatAccountOwner,
    type ExternalFiatAccountPaymentRails as ExternalFiatAccountPaymentRails,
    type ExternalFiatAccountPixData as ExternalFiatAccountPixData,
    type ExternalFiatAccountResponse as ExternalFiatAccountResponse,
    type ExternalFiatAccountSwiftCategory as ExternalFiatAccountSwiftCategory,
    type ExternalFiatAccountSwiftData as ExternalFiatAccountSwiftData,
    type ExternalFiatAccountSwiftPurposeOfFunds as ExternalFiatAccountSwiftPurposeOfFunds,
    type ExternalFiatAccountUsData as ExternalFiatAccountUsData,
    type FiatCurrency as FiatCurrency,
    type FiatDepositAccount as FiatDepositAccount,
    type FiatDepositAccountDestination as FiatDepositAccountDestination,
    type FiatDepositAccountResponse as FiatDepositAccountResponse,
    type FiatDepositAccountSource as FiatDepositAccountSource,
    type FiatDepositAccountStatus as FiatDepositAccountStatus,
    type FiatDepositInstructions as FiatDepositInstructions,
    type FiatPaymentRail as FiatPaymentRail,
    type KYBAccountPurpose as KYBAccountPurpose,
    type KYBAssociatedPerson as KYBAssociatedPerson,
    type KYBBusinessDocument as KYBBusinessDocument,
    type KYBBusinessType as KYBBusinessType,
    type KYBDocumentPurpose as KYBDocumentPurpose,
    type KYBEstimatedAnnualRevenue as KYBEstimatedAnnualRevenue,
    type KYBHighRiskActivity as KYBHighRiskActivity,
    type KYBIndividualDocument as KYBIndividualDocument,
    type KYBIndividualDocumentPurpose as KYBIndividualDocumentPurpose,
    type KYBLinksRequestBody as KYBLinksRequestBody,
    type KYBPlaceOfBirth as KYBPlaceOfBirth,
    type KYBPubliclyTradedListing as KYBPubliclyTradedListing,
    type KYBRegulatedActivity as KYBRegulatedActivity,
    type KYBSourceOfFunds as KYBSourceOfFunds,
    type KYBStatusListResponse as KYBStatusListResponse,
    type KYBStatusResponse as KYBStatusResponse,
    type KYBSubmitData as KYBSubmitData,
    type KYBSubmitRequestBody as KYBSubmitRequestBody,
    type KYBTosRequestBody as KYBTosRequestBody,
    type KYCLinkCollect as KYCLinkCollect,
    type KYCLinksRequestBody as KYCLinksRequestBody,
    type KYCStatusListResponse as KYCStatusListResponse,
    type KYCStatusResponse as KYCStatusResponse,
    type KYCSubmitData as KYCSubmitData,
    type KYCSubmitRequestBody as KYCSubmitRequestBody,
    type KyxCapabilities as KyxCapabilities,
    type KyxCapabilityStatus as KyxCapabilityStatus,
    type KyxEndorsement as KyxEndorsement,
    type KyxEndorsementName as KyxEndorsementName,
    type KyxEndorsementStatus as KyxEndorsementStatus,
    type KyxEnvironment as KyxEnvironment,
    type KyxProvider as KyxProvider,
    type KyxProviderStatus as KyxProviderStatus,
    type KyxScreen as KyxScreen,
    type KyxScreenResult as KyxScreenResult,
    type KyxTosRequestBody as KyxTosRequestBody,
    type KyxTosResponse as KyxTosResponse,
    type KyxTosStatus as KyxTosStatus,
    type KyxTosStatusDetail as KyxTosStatusDetail,
    type KyxVerificationStatus as KyxVerificationStatus,
    type KyxVerificationStatusDetail as KyxVerificationStatusDetail,
    type ListExternalFiatAccountsResponse as ListExternalFiatAccountsResponse,
    type ListFiatDepositAccountsResponse as ListFiatDepositAccountsResponse,
    type ListOrganizationExternalFiatAccountsResponse as ListOrganizationExternalFiatAccountsResponse,
    type OfframpDepositInstructions as OfframpDepositInstructions,
    type OfframpResponse as OfframpResponse,
    type OnrampAsset as OnrampAsset,
    type OnrampChain as OnrampChain,
    type OnrampDepositInstructions as OnrampDepositInstructions,
    type OnrampKYCResponse as OnrampKYCResponse,
    type OnrampKYCStatus as OnrampKYCStatus,
    type OnrampResponse as OnrampResponse,
    type OnrampTransferStatus as OnrampTransferStatus,
    type OrganizationExternalFiatAccount as OrganizationExternalFiatAccount,
    type OrganizationExternalFiatAccountResponse as OrganizationExternalFiatAccountResponse,
    type PayoutDestination as PayoutDestination,
    type PayoutPaymentRail as PayoutPaymentRail,
    type PayoutSource as PayoutSource,
    type PayoutTravelRule as PayoutTravelRule,
    type TravelRuleBusinessCounterparty as TravelRuleBusinessCounterparty,
    type TravelRuleCounterparty as TravelRuleCounterparty,
    type TravelRuleIndividualCounterparty as TravelRuleIndividualCounterparty,
    type TravelRuleSelfCounterparty as TravelRuleSelfCounterparty,
    type VerificationAddress as VerificationAddress,
    type VerificationDocument as VerificationDocument,
  };

  export {
    Onramps as Onramps,
    type BridgeFiatCustomerResponse as BridgeFiatCustomerResponse,
    type BridgeFiatRejectionReason as BridgeFiatRejectionReason,
    type BridgeSandboxFiatCustomerResponse as BridgeSandboxFiatCustomerResponse,
    type Caip2ChainID as Caip2ChainID,
    type CreateLinkAuthIntentInput as CreateLinkAuthIntentInput,
    type CreateLinkAuthIntentResponse as CreateLinkAuthIntentResponse,
    type CreateOrUpdateFiatCustomerRequestInput as CreateOrUpdateFiatCustomerRequestInput,
    type CreateStripeOnrampSessionInput as CreateStripeOnrampSessionInput,
    type CreateStripeOnrampSessionResponse as CreateStripeOnrampSessionResponse,
    type ExchangeStripeTokensInput as ExchangeStripeTokensInput,
    type ExchangeStripeTokensResponse as ExchangeStripeTokensResponse,
    type FiatAmount as FiatAmount,
    type FiatCurrencyCode as FiatCurrencyCode,
    type FiatCustomerResponse as FiatCustomerResponse,
    type FiatOnrampDestination as FiatOnrampDestination,
    type FiatOnrampEnvironment as FiatOnrampEnvironment,
    type FiatOnrampProvider as FiatOnrampProvider,
    type FiatOnrampProviderError as FiatOnrampProviderError,
    type FiatOnrampQuote as FiatOnrampQuote,
    type FiatOnrampSource as FiatOnrampSource,
    type FiatOnrampStripeSDKSessionResponse as FiatOnrampStripeSDKSessionResponse,
    type FiatOnrampTransactionStatus as FiatOnrampTransactionStatus,
    type FiatOnrampURLSessionResponse as FiatOnrampURLSessionResponse,
    type GetFiatCustomerRequestInput as GetFiatCustomerRequestInput,
    type GetFiatOnrampQuotesInput as GetFiatOnrampQuotesInput,
    type GetFiatOnrampQuotesResponse as GetFiatOnrampQuotesResponse,
    type GetFiatOnrampTransactionStatusInput as GetFiatOnrampTransactionStatusInput,
    type GetFiatOnrampTransactionStatusResponse as GetFiatOnrampTransactionStatusResponse,
    type GetFiatOnrampURLInput as GetFiatOnrampURLInput,
    type GetFiatOnrampURLResponse as GetFiatOnrampURLResponse,
    type GetStripeCryptoCustomerResponse as GetStripeCryptoCustomerResponse,
    type GetStripeOnrampTransactionLimitsQueryParams as GetStripeOnrampTransactionLimitsQueryParams,
    type GetStripeOnrampTransactionLimitsResponse as GetStripeOnrampTransactionLimitsResponse,
    type LinkAuthIntentCreated as LinkAuthIntentCreated,
    type LinkAuthIntentNoAccount as LinkAuthIntentNoAccount,
    type ListStripeConsumerWalletsResponse as ListStripeConsumerWalletsResponse,
    type ListStripePaymentTokensResponse as ListStripePaymentTokensResponse,
    type OnrampSessionParams as OnrampSessionParams,
    type OnrampSessionTransactionDetails as OnrampSessionTransactionDetails,
    type RefreshStripeQuoteResponse as RefreshStripeQuoteResponse,
    type StripeConsumerWallet as StripeConsumerWallet,
    type StripeCryptoCustomerActive as StripeCryptoCustomerActive,
    type StripeCryptoCustomerExpired as StripeCryptoCustomerExpired,
    type StripeCryptoCustomerNone as StripeCryptoCustomerNone,
    type StripeKYCRegion as StripeKYCRegion,
    type StripeKYCTier as StripeKYCTier,
    type StripeOnrampCheckoutResponse as StripeOnrampCheckoutResponse,
    type StripeOnrampSessionStatus as StripeOnrampSessionStatus,
    type StripeOnrampTransactionLimit as StripeOnrampTransactionLimit,
    type StripePaymentToken as StripePaymentToken,
    type StripeTransactionDetails as StripeTransactionDetails,
    type StripeVerification as StripeVerification,
  };

  export {
    Funding as Funding,
    type CoinbaseBlockchain as CoinbaseBlockchain,
    type CoinbaseEthereumAsset as CoinbaseEthereumAsset,
    type CoinbaseOnRampEthereumAddress as CoinbaseOnRampEthereumAddress,
    type CoinbaseOnRampInitEthereumInput as CoinbaseOnRampInitEthereumInput,
    type CoinbaseOnRampInitInput as CoinbaseOnRampInitInput,
    type CoinbaseOnRampInitResponse as CoinbaseOnRampInitResponse,
    type CoinbaseOnRampInitSolanaInput as CoinbaseOnRampInitSolanaInput,
    type CoinbaseOnRampSolanaAddress as CoinbaseOnRampSolanaAddress,
    type CoinbaseOnRampStatus as CoinbaseOnRampStatus,
    type CoinbaseOnRampStatusResponse as CoinbaseOnRampStatusResponse,
    type CoinbaseSolanaAsset as CoinbaseSolanaAsset,
    type MoonpayCurrencyCode as MoonpayCurrencyCode,
    type MoonpayFiatOnRampEthereumConfig as MoonpayFiatOnRampEthereumConfig,
    type MoonpayFiatOnRampEthereumInput as MoonpayFiatOnRampEthereumInput,
    type MoonpayFiatOnRampSolanaConfig as MoonpayFiatOnRampSolanaConfig,
    type MoonpayFiatOnRampSolanaInput as MoonpayFiatOnRampSolanaInput,
    type MoonpayOnRampSandboxConfig as MoonpayOnRampSandboxConfig,
    type MoonpayOnRampSignInput as MoonpayOnRampSignInput,
    type MoonpayOnRampSignResponse as MoonpayOnRampSignResponse,
    type MoonpayPaymentMethod as MoonpayPaymentMethod,
    type MoonpaySolanaCurrencyCode as MoonpaySolanaCurrencyCode,
    type MoonpayUiConfig as MoonpayUiConfig,
    type MoonpayUiTheme as MoonpayUiTheme,
  };

  export {
    CrossApp as CrossApp,
    type CrossAppConnection as CrossAppConnection,
    type CrossAppConnectionsResponse as CrossAppConnectionsResponse,
  };

  export {
    OAuth as OAuth,
    type DeviceAuthorizationResponse as DeviceAuthorizationResponse,
    type OAuthGrant as OAuthGrant,
    type OAuthGrantListResponse as OAuthGrantListResponse,
    type OAuthGrantRevokeResponse as OAuthGrantRevokeResponse,
  };

  export {
    Yield as Yield,
    type EthereumVaultDetailsInput as EthereumVaultDetailsInput,
    type EthereumVaultDetailsResponse as EthereumVaultDetailsResponse,
    type EthereumVaultPosition as EthereumVaultPosition,
    type EthereumVaultResponse as EthereumVaultResponse,
    type EthereumYieldClaimIDInput as EthereumYieldClaimIDInput,
    type EthereumYieldClaimInput as EthereumYieldClaimInput,
    type EthereumYieldClaimResponse as EthereumYieldClaimResponse,
    type EthereumYieldClaimReward as EthereumYieldClaimReward,
    type EthereumYieldDepositInput as EthereumYieldDepositInput,
    type EthereumYieldPositionResponse as EthereumYieldPositionResponse,
    type EthereumYieldPositionsInput as EthereumYieldPositionsInput,
    type EthereumYieldProvider as EthereumYieldProvider,
    type EthereumYieldSweepIDInput as EthereumYieldSweepIDInput,
    type EthereumYieldSweepResponse as EthereumYieldSweepResponse,
    type EthereumYieldSweepStatus as EthereumYieldSweepStatus,
    type EthereumYieldSweepType as EthereumYieldSweepType,
    type EthereumYieldWithdrawInput as EthereumYieldWithdrawInput,
    type EvmCaip2ChainID as EvmCaip2ChainID,
    type VaultAsset as VaultAsset,
  };

  export {
    KrakenEmbed as KrakenEmbed,
    type KrakenEmbedAssetSortOption as KrakenEmbedAssetSortOption,
    type KrakenEmbedCancelCustomOrderInput as KrakenEmbedCancelCustomOrderInput,
    type KrakenEmbedCancelCustomOrderPath as KrakenEmbedCancelCustomOrderPath,
    type KrakenEmbedCancelCustomOrderResponse as KrakenEmbedCancelCustomOrderResponse,
    type KrakenEmbedCancelCustomOrderResult as KrakenEmbedCancelCustomOrderResult,
    type KrakenEmbedCountryCode as KrakenEmbedCountryCode,
    type KrakenEmbedCreateCustomOrderInput as KrakenEmbedCreateCustomOrderInput,
    type KrakenEmbedCreateCustomOrderResponse as KrakenEmbedCreateCustomOrderResponse,
    type KrakenEmbedCreateCustomOrderResult as KrakenEmbedCreateCustomOrderResult,
    type KrakenEmbedCurrentDayPnl as KrakenEmbedCurrentDayPnl,
    type KrakenEmbedCustomOrder as KrakenEmbedCustomOrder,
    type KrakenEmbedCustomOrderAction as KrakenEmbedCustomOrderAction,
    type KrakenEmbedCustomOrderAmount as KrakenEmbedCustomOrderAmount,
    type KrakenEmbedCustomOrderOccurrence as KrakenEmbedCustomOrderOccurrence,
    type KrakenEmbedCustomOrderOccurrenceExecutedAction as KrakenEmbedCustomOrderOccurrenceExecutedAction,
    type KrakenEmbedCustomOrderOccurrenceStatus as KrakenEmbedCustomOrderOccurrenceStatus,
    type KrakenEmbedCustomOrderOccurrenceTrigger as KrakenEmbedCustomOrderOccurrenceTrigger,
    type KrakenEmbedCustomOrderOccurrenceTriggerType as KrakenEmbedCustomOrderOccurrenceTriggerType,
    type KrakenEmbedCustomOrderQuoteAsset as KrakenEmbedCustomOrderQuoteAsset,
    type KrakenEmbedCustomOrderStatus as KrakenEmbedCustomOrderStatus,
    type KrakenEmbedCustomOrderStatusValue as KrakenEmbedCustomOrderStatusValue,
    type KrakenEmbedCustomOrderTrigger as KrakenEmbedCustomOrderTrigger,
    type KrakenEmbedCustomOrderTriggerCondition as KrakenEmbedCustomOrderTriggerCondition,
    type KrakenEmbedEarnAmount as KrakenEmbedEarnAmount,
    type KrakenEmbedEarnAprEstimate as KrakenEmbedEarnAprEstimate,
    type KrakenEmbedEarnAsset as KrakenEmbedEarnAsset,
    type KrakenEmbedEarnUserAllocation as KrakenEmbedEarnUserAllocation,
    type KrakenEmbedFullName as KrakenEmbedFullName,
    type KrakenEmbedGetAssetListQueryParamsSchema as KrakenEmbedGetAssetListQueryParamsSchema,
    type KrakenEmbedGetCustomOrderHistoryQueryParams as KrakenEmbedGetCustomOrderHistoryQueryParams,
    type KrakenEmbedGetCustomOrderHistoryResponse as KrakenEmbedGetCustomOrderHistoryResponse,
    type KrakenEmbedGetCustomOrderHistoryResult as KrakenEmbedGetCustomOrderHistoryResult,
    type KrakenEmbedGetCustomOrderQueryParams as KrakenEmbedGetCustomOrderQueryParams,
    type KrakenEmbedGetCustomOrderResponse as KrakenEmbedGetCustomOrderResponse,
    type KrakenEmbedGetCustomOrderResult as KrakenEmbedGetCustomOrderResult,
    type KrakenEmbedGetEarnAssetsKrakenResponse as KrakenEmbedGetEarnAssetsKrakenResponse,
    type KrakenEmbedGetEarnAssetsQueryParams as KrakenEmbedGetEarnAssetsQueryParams,
    type KrakenEmbedGetEarnAssetsResponse as KrakenEmbedGetEarnAssetsResponse,
    type KrakenEmbedGetEarnAssetsResult as KrakenEmbedGetEarnAssetsResult,
    type KrakenEmbedGetEarnSummaryKrakenResponse as KrakenEmbedGetEarnSummaryKrakenResponse,
    type KrakenEmbedGetEarnSummaryQueryParams as KrakenEmbedGetEarnSummaryQueryParams,
    type KrakenEmbedGetEarnSummaryResponse as KrakenEmbedGetEarnSummaryResponse,
    type KrakenEmbedGetEarnSummaryResult as KrakenEmbedGetEarnSummaryResult,
    type KrakenEmbedGetPortfolioDetailsQueryParamsSchema as KrakenEmbedGetPortfolioDetailsQueryParamsSchema,
    type KrakenEmbedGetPortfolioSummaryQueryParams as KrakenEmbedGetPortfolioSummaryQueryParams,
    type KrakenEmbedGetPortfolioSummaryResponse as KrakenEmbedGetPortfolioSummaryResponse,
    type KrakenEmbedGetPortfolioSummaryResult as KrakenEmbedGetPortfolioSummaryResult,
    type KrakenEmbedGetPortfolioTransactionsQueryParamsSchema as KrakenEmbedGetPortfolioTransactionsQueryParamsSchema,
    type KrakenEmbedGetQuoteQueryParams as KrakenEmbedGetQuoteQueryParams,
    type KrakenEmbedIdentityDocumentType as KrakenEmbedIdentityDocumentType,
    type KrakenEmbedIncludeCurrentDayPnlQueryParam as KrakenEmbedIncludeCurrentDayPnlQueryParam,
    type KrakenEmbedListCustomOrdersQueryParams as KrakenEmbedListCustomOrdersQueryParams,
    type KrakenEmbedListCustomOrdersResponse as KrakenEmbedListCustomOrdersResponse,
    type KrakenEmbedListCustomOrdersResult as KrakenEmbedListCustomOrdersResult,
    type KrakenEmbedPortfolioSummaryPayload as KrakenEmbedPortfolioSummaryPayload,
    type KrakenEmbedPortfolioTransactionRefID as KrakenEmbedPortfolioTransactionRefID,
    type KrakenEmbedPortfolioTransactionRefIDType as KrakenEmbedPortfolioTransactionRefIDType,
    type KrakenEmbedQuoteType as KrakenEmbedQuoteType,
    type KrakenEmbedResidence as KrakenEmbedResidence,
    type KrakenEmbedResidenceDocumentType as KrakenEmbedResidenceDocumentType,
    type KrakenEmbedSortingOrder as KrakenEmbedSortingOrder,
    type KrakenEmbedStartAddressMetadata as KrakenEmbedStartAddressMetadata,
    type KrakenEmbedStartAddressVerificationURLInput as KrakenEmbedStartAddressVerificationURLInput,
    type KrakenEmbedStartIdentityInfo as KrakenEmbedStartIdentityInfo,
    type KrakenEmbedStartIdentityMetadata as KrakenEmbedStartIdentityMetadata,
    type KrakenEmbedStartIdentityVerificationURLInput as KrakenEmbedStartIdentityVerificationURLInput,
    type KrakenEmbedStartLivenessVerificationURLInput as KrakenEmbedStartLivenessVerificationURLInput,
    type KrakenEmbedStartVerificationDebug as KrakenEmbedStartVerificationDebug,
    type KrakenEmbedStartVerificationURLInput as KrakenEmbedStartVerificationURLInput,
    type KrakenEmbedStartVerificationURLResponse as KrakenEmbedStartVerificationURLResponse,
    type KrakenEmbedStartVerificationURLResult as KrakenEmbedStartVerificationURLResult,
    type KrakenEmbedToggleAutoEarnKrakenResponse as KrakenEmbedToggleAutoEarnKrakenResponse,
    type KrakenEmbedToggleAutoEarnQueryParams as KrakenEmbedToggleAutoEarnQueryParams,
    type KrakenEmbedToggleAutoEarnResponse as KrakenEmbedToggleAutoEarnResponse,
    type KrakenEmbedTransactionStatus as KrakenEmbedTransactionStatus,
    type KrakenEmbedTransactionType as KrakenEmbedTransactionType,
    type KrakenEmbedUpcomingReward as KrakenEmbedUpcomingReward,
  };

  export { Actions as Actions, type ListActions as ListActions };

  export {
    Swaps as Swaps,
    type SwapDestination as SwapDestination,
    type SwapQuoteDestination as SwapQuoteDestination,
    type SwapQuoteRequestBody as SwapQuoteRequestBody,
    type SwapQuoteResponse as SwapQuoteResponse,
    type SwapRequestBody as SwapRequestBody,
    type SwapSource as SwapSource,
  };
}
