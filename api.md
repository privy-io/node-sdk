# Apps

Types:

- <code><a href="./src/resources/apps/apps.ts">AllowlistDeletionResponse</a></code>
- <code><a href="./src/resources/apps/apps.ts">AllowlistEntry</a></code>
- <code><a href="./src/resources/apps/apps.ts">AppAllowlistConfig</a></code>
- <code><a href="./src/resources/apps/apps.ts">AppCustomOAuthProvider</a></code>
- <code><a href="./src/resources/apps/apps.ts">AppResponse</a></code>
- <code><a href="./src/resources/apps/apps.ts">Caip2</a></code>
- <code><a href="./src/resources/apps/apps.ts">CaptchaProvider</a></code>
- <code><a href="./src/resources/apps/apps.ts">Currency</a></code>
- <code><a href="./src/resources/apps/apps.ts">CurrencyAsset</a></code>
- <code><a href="./src/resources/apps/apps.ts">DenylistEmailDomainInput</a></code>
- <code><a href="./src/resources/apps/apps.ts">DenylistEmailInput</a></code>
- <code><a href="./src/resources/apps/apps.ts">DenylistEntry</a></code>
- <code><a href="./src/resources/apps/apps.ts">DenylistEntryCreateRequestBody</a></code>
- <code><a href="./src/resources/apps/apps.ts">DenylistEntryDeleteRequestBody</a></code>
- <code><a href="./src/resources/apps/apps.ts">DenylistEthereumAddressInput</a></code>
- <code><a href="./src/resources/apps/apps.ts">DenylistListResponse</a></code>
- <code><a href="./src/resources/apps/apps.ts">DenylistPhoneInput</a></code>
- <code><a href="./src/resources/apps/apps.ts">DenylistRuleType</a></code>
- <code><a href="./src/resources/apps/apps.ts">DenylistSolanaAddressInput</a></code>
- <code><a href="./src/resources/apps/apps.ts">EmailDomain</a></code>
- <code><a href="./src/resources/apps/apps.ts">EmailDomainInviteInput</a></code>
- <code><a href="./src/resources/apps/apps.ts">EmailInviteInput</a></code>
- <code><a href="./src/resources/apps/apps.ts">EmbeddedWalletChainConfig</a></code>
- <code><a href="./src/resources/apps/apps.ts">EmbeddedWalletConfigSchema</a></code>
- <code><a href="./src/resources/apps/apps.ts">EmbeddedWalletCreateOnLogin</a></code>
- <code><a href="./src/resources/apps/apps.ts">EmbeddedWalletInputSchema</a></code>
- <code><a href="./src/resources/apps/apps.ts">EmbeddedWalletMode</a></code>
- <code><a href="./src/resources/apps/apps.ts">FundingConfigResponseSchema</a></code>
- <code><a href="./src/resources/apps/apps.ts">FundingMethodEnum</a></code>
- <code><a href="./src/resources/apps/apps.ts">FundingOption</a></code>
- <code><a href="./src/resources/apps/apps.ts">GasSpendCurrency</a></code>
- <code><a href="./src/resources/apps/apps.ts">GasSpendRequestBody</a></code>
- <code><a href="./src/resources/apps/apps.ts">GasSpendResponseBody</a></code>
- <code><a href="./src/resources/apps/apps.ts">MfaMethod</a></code>
- <code><a href="./src/resources/apps/apps.ts">PhoneInviteInput</a></code>
- <code><a href="./src/resources/apps/apps.ts">TelegramAuthConfigSchema</a></code>
- <code><a href="./src/resources/apps/apps.ts">TestAccount</a></code>
- <code><a href="./src/resources/apps/apps.ts">TestAccountsResponse</a></code>
- <code><a href="./src/resources/apps/apps.ts">TransactionMfaEnforcementMode</a></code>
- <code><a href="./src/resources/apps/apps.ts">UserInviteInput</a></code>
- <code><a href="./src/resources/apps/apps.ts">UserOwnedRecoveryOption</a></code>
- <code><a href="./src/resources/apps/apps.ts">WalletInviteInput</a></code>

Methods:

- <code title="get /v1/apps/{app_id}">client.apps.<a href="./src/resources/apps/apps.ts">get</a>(appID) -> AppResponse</code>
- <code title="get /v1/apps/gas_spend">client.apps.<a href="./src/resources/apps/apps.ts">getGasSpend</a>({ ...params }) -> GasSpendResponseBody</code>
- <code title="get /v1/apps/{app_id}/test_credentials">client.apps.<a href="./src/resources/apps/apps.ts">getTestCredentials</a>(appID) -> TestAccountsResponse</code>

## Allowlist

Types:

- <code><a href="./src/resources/apps/allowlist.ts">AllowlistListResponse</a></code>

Methods:

- <code title="post /v1/apps/{app_id}/allowlist">client.apps.allowlist.<a href="./src/resources/apps/allowlist.ts">create</a>(appID, { ...params }) -> AllowlistEntry</code>
- <code title="get /v1/apps/{app_id}/allowlist">client.apps.allowlist.<a href="./src/resources/apps/allowlist.ts">list</a>(appID) -> AllowlistListResponse</code>
- <code title="delete /v1/apps/{app_id}/allowlist">client.apps.allowlist.<a href="./src/resources/apps/allowlist.ts">delete</a>(appID, { ...params }) -> AllowlistDeletionResponse</code>

## Denylist

Methods:

- <code title="post /v1/apps/{app_id}/denylist">client.apps.denylist.<a href="./src/resources/apps/denylist.ts">create</a>(appID, { ...params }) -> DenylistEntry</code>
- <code title="get /v1/apps/{app_id}/denylist">client.apps.denylist.<a href="./src/resources/apps/denylist.ts">list</a>(appID, { ...params }) -> DenylistEntriesCursor</code>
- <code title="delete /v1/apps/{app_id}/denylist">client.apps.denylist.<a href="./src/resources/apps/denylist.ts">delete</a>(appID, { ...params }) -> void</code>

# Cards

Types:

- <code><a href="./src/resources/cards.ts">CardIssuingBankAgreement</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingBankInfo</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingCancellationReason</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingCardResponse</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingCardStatus</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingCardholder</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingCardsResponse</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingConfig</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingConfigQueryParams</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingConfigResponse</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingCreateCardInput</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingCustomerBankTermsRequiredResponse</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingCustomerConsentsRequestBody</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingCustomerElectronicDisclosureRequiredResponse</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingCustomerErrorResponse</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingCustomerInput</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingCustomerKYCRequiredResponse</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingCustomerNotCreatedResponse</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingCustomerPendingResponse</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingCustomerProviderTermsRequiredResponse</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingCustomerReadyResponse</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingCustomerRejectedResponse</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingCustomerRejectionReason</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingCustomerResponse</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingCustomerUnderReviewResponse</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingDispute</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingDisputeStatus</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingEphemeralKey</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingEphemeralKeyRequestBody</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingEphemeralKeyResponse</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingErc4626VaultFundingSource</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingErc4626VaultProvider</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingFundingSource</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingListCardsInput</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingListTransactionsInput</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingMerchant</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingPinUpdate</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingReplaceCardRequestBody</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingReplacementReason</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingStatementQueryParams</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingTempoEarnVaultFundingSource</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingTransactionResponse</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingTransactionStatus</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingTransactionsResponse</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingUpdateCardInput</a></code>
- <code><a href="./src/resources/cards.ts">CardIssuingWalletFundingSource</a></code>

# Intents

Types:

- <code><a href="./src/resources/intents.ts">BaseActionResult</a></code>
- <code><a href="./src/resources/intents.ts">BaseIntentResponse</a></code>
- <code><a href="./src/resources/intents.ts">ConditionSetDeleteIntentResponse</a></code>
- <code><a href="./src/resources/intents.ts">ConditionSetIntentDeleteRequestBody</a></code>
- <code><a href="./src/resources/intents.ts">ConditionSetIntentDeleteRequestDetails</a></code>
- <code><a href="./src/resources/intents.ts">ConditionSetIntentResponse</a></code>
- <code><a href="./src/resources/intents.ts">ConditionSetItemDeleteIntentResponse</a></code>
- <code><a href="./src/resources/intents.ts">ConditionSetItemIntentCreateRequestDetails</a></code>
- <code><a href="./src/resources/intents.ts">ConditionSetItemIntentDeleteRequestBody</a></code>
- <code><a href="./src/resources/intents.ts">ConditionSetItemIntentDeleteRequestDetails</a></code>
- <code><a href="./src/resources/intents.ts">ConditionSetItemIntentPatchRequestDetails</a></code>
- <code><a href="./src/resources/intents.ts">ConditionSetItemIntentRequestDetails</a></code>
- <code><a href="./src/resources/intents.ts">ConditionSetItemIntentResponse</a></code>
- <code><a href="./src/resources/intents.ts">ConditionSetItemIntentUpdateRequestDetails</a></code>
- <code><a href="./src/resources/intents.ts">ConditionSetItemMutateIntentResponse</a></code>
- <code><a href="./src/resources/intents.ts">ConditionSetItemUpdateIntentResponse</a></code>
- <code><a href="./src/resources/intents.ts">IntentAuthorization</a></code>
- <code><a href="./src/resources/intents.ts">IntentAuthorizationKeyMember</a></code>
- <code><a href="./src/resources/intents.ts">IntentAuthorizationKeyQuorum</a></code>
- <code><a href="./src/resources/intents.ts">IntentAuthorizationKeyQuorumMember</a></code>
- <code><a href="./src/resources/intents.ts">IntentAuthorizationMember</a></code>
- <code><a href="./src/resources/intents.ts">IntentAuthorizationUserMember</a></code>
- <code><a href="./src/resources/intents.ts">IntentAuthorizeInput</a></code>
- <code><a href="./src/resources/intents.ts">IntentCreationHeaders</a></code>
- <code><a href="./src/resources/intents.ts">IntentResponse</a></code>
- <code><a href="./src/resources/intents.ts">IntentStatus</a></code>
- <code><a href="./src/resources/intents.ts">IntentType</a></code>
- <code><a href="./src/resources/intents.ts">KeyQuorumDeleteIntentResponse</a></code>
- <code><a href="./src/resources/intents.ts">KeyQuorumIntentDeleteRequestBody</a></code>
- <code><a href="./src/resources/intents.ts">KeyQuorumIntentDeleteRequestDetails</a></code>
- <code><a href="./src/resources/intents.ts">KeyQuorumIntentRequestDetails</a></code>
- <code><a href="./src/resources/intents.ts">KeyQuorumIntentRequestDetailsUnion</a></code>
- <code><a href="./src/resources/intents.ts">KeyQuorumIntentResponse</a></code>
- <code><a href="./src/resources/intents.ts">KeyQuorumUpdateIntentResponse</a></code>
- <code><a href="./src/resources/intents.ts">PolicyDeleteIntentResponse</a></code>
- <code><a href="./src/resources/intents.ts">PolicyIntentDeleteRequestBody</a></code>
- <code><a href="./src/resources/intents.ts">PolicyIntentDeleteRequestDetails</a></code>
- <code><a href="./src/resources/intents.ts">PolicyIntentRequestDetails</a></code>
- <code><a href="./src/resources/intents.ts">PolicyIntentRequestDetailsUnion</a></code>
- <code><a href="./src/resources/intents.ts">PolicyIntentResponse</a></code>
- <code><a href="./src/resources/intents.ts">PolicyUpdateIntentResponse</a></code>
- <code><a href="./src/resources/intents.ts">RawSignIntentRequestDetails</a></code>
- <code><a href="./src/resources/intents.ts">RawSignIntentResponse</a></code>
- <code><a href="./src/resources/intents.ts">RpcIntentRequestDetails</a></code>
- <code><a href="./src/resources/intents.ts">RpcIntentResponse</a></code>
- <code><a href="./src/resources/intents.ts">RuleDeleteIntentResponse</a></code>
- <code><a href="./src/resources/intents.ts">RuleIntentCreateRequestDetails</a></code>
- <code><a href="./src/resources/intents.ts">RuleIntentDeleteRequestBody</a></code>
- <code><a href="./src/resources/intents.ts">RuleIntentDeleteRequestDetails</a></code>
- <code><a href="./src/resources/intents.ts">RuleIntentRequestDetails</a></code>
- <code><a href="./src/resources/intents.ts">RuleIntentResponse</a></code>
- <code><a href="./src/resources/intents.ts">RuleIntentUpdateRequestDetails</a></code>
- <code><a href="./src/resources/intents.ts">RuleMutateIntentResponse</a></code>
- <code><a href="./src/resources/intents.ts">TransferIntentRequestDetails</a></code>
- <code><a href="./src/resources/intents.ts">TransferIntentResponse</a></code>
- <code><a href="./src/resources/intents.ts">WalletIntentResponse</a></code>

Methods:

- <code title="get /v1/intents">client.intents.<a href="./src/resources/intents.ts">list</a>({ ...params }) -> IntentResponsesCursor</code>
- <code title="post /v1/intents/{intent_id}/authorize">client.intents.<a href="./src/resources/intents.ts">\_authorize</a>(intentID, { ...params }) -> IntentResponse</code>
- <code title="post /v1/intents/condition_sets/{condition_set_id}/condition_set_items">client.intents.<a href="./src/resources/intents.ts">createConditionSetItems</a>(conditionSetID, [ ...condition_set_items_request_body ]) -> ConditionSetItemMutateIntentResponse</code>
- <code title="post /v1/intents/policies/{policy_id}/rules">client.intents.<a href="./src/resources/intents.ts">createPolicyRule</a>(policyID, { ...params }) -> RuleMutateIntentResponse</code>
- <code title="delete /v1/intents/condition_sets/{condition_set_id}">client.intents.<a href="./src/resources/intents.ts">deleteConditionSet</a>(conditionSetID, { ...params }) -> ConditionSetDeleteIntentResponse</code>
- <code title="delete /v1/intents/condition_sets/{condition_set_id}/condition_set_items/{condition_set_item_id}">client.intents.<a href="./src/resources/intents.ts">deleteConditionSetItem</a>(conditionSetItemID, { ...params }) -> ConditionSetItemDeleteIntentResponse</code>
- <code title="delete /v1/intents/key_quorums/{key_quorum_id}">client.intents.<a href="./src/resources/intents.ts">deleteKeyQuorum</a>(keyQuorumID, { ...params }) -> KeyQuorumDeleteIntentResponse</code>
- <code title="delete /v1/intents/policies/{policy_id}">client.intents.<a href="./src/resources/intents.ts">deletePolicy</a>(policyID, { ...params }) -> PolicyDeleteIntentResponse</code>
- <code title="delete /v1/intents/policies/{policy_id}/rules/{rule_id}">client.intents.<a href="./src/resources/intents.ts">deletePolicyRule</a>(ruleID, { ...params }) -> RuleDeleteIntentResponse</code>
- <code title="get /v1/intents/{intent_id}">client.intents.<a href="./src/resources/intents.ts">get</a>(intentID) -> IntentResponse</code>
- <code title="post /v1/intents/wallets/{wallet_id}/raw_sign">client.intents.<a href="./src/resources/intents.ts">rawSign</a>(walletID, { ...params }) -> RawSignIntentResponse</code>
- <code title="post /v1/intents/{intent_id}/reject">client.intents.<a href="./src/resources/intents.ts">reject</a>(intentID) -> IntentResponse</code>
- <code title="post /v1/intents/wallets/{wallet_id}/rpc">client.intents.<a href="./src/resources/intents.ts">rpc</a>(walletID, { ...params }) -> RpcIntentResponse</code>
- <code title="post /v1/intents/wallets/{wallet_id}/transfer">client.intents.<a href="./src/resources/intents.ts">transfer</a>(walletID, { ...params }) -> TransferIntentResponse</code>
- <code title="patch /v1/intents/condition_sets/{condition_set_id}/condition_set_items/{condition_set_item_id}">client.intents.<a href="./src/resources/intents.ts">updateConditionSetItem</a>(conditionSetItemID, { ...params }) -> ConditionSetItemUpdateIntentResponse</code>
- <code title="put /v1/intents/condition_sets/{condition_set_id}/condition_set_items">client.intents.<a href="./src/resources/intents.ts">updateConditionSetItems</a>(conditionSetID, [ ...condition_set_items_request_body ]) -> ConditionSetItemMutateIntentResponse</code>
- <code title="patch /v1/intents/key_quorums/{key_quorum_id}">client.intents.<a href="./src/resources/intents.ts">updateKeyQuorum</a>(keyQuorumID, { ...params }) -> KeyQuorumUpdateIntentResponse</code>
- <code title="patch /v1/intents/policies/{policy_id}">client.intents.<a href="./src/resources/intents.ts">updatePolicy</a>(policyID, { ...params }) -> PolicyUpdateIntentResponse</code>
- <code title="patch /v1/intents/policies/{policy_id}/rules/{rule_id}">client.intents.<a href="./src/resources/intents.ts">updatePolicyRule</a>(ruleID, { ...params }) -> RuleMutateIntentResponse</code>
- <code title="patch /v1/intents/wallets/{wallet_id}">client.intents.<a href="./src/resources/intents.ts">updateWallet</a>(walletID, { ...params }) -> WalletIntentResponse</code>

# KeyQuorums

Types:

- <code><a href="./src/resources/key-quorums.ts">AuthorizationKey</a></code>
- <code><a href="./src/resources/key-quorums.ts">KeyQuorum</a></code>
- <code><a href="./src/resources/key-quorums.ts">KeyQuorumAuthorizationHeaders</a></code>
- <code><a href="./src/resources/key-quorums.ts">KeyQuorumCreateRequestBody</a></code>
- <code><a href="./src/resources/key-quorums.ts">KeyQuorumUpdateRequestBody</a></code>
- <code><a href="./src/resources/key-quorums.ts">KeyQuorumsResponse</a></code>

Methods:

- <code title="post /v1/key_quorums">client.keyQuorums.<a href="./src/resources/key-quorums.ts">create</a>({ ...params }) -> KeyQuorum</code>
- <code title="get /v1/key_quorums">client.keyQuorums.<a href="./src/resources/key-quorums.ts">list</a>({ ...params }) -> KeyQuoraCursor</code>
- <code title="delete /v1/key_quorums/{key_quorum_id}">client.keyQuorums.<a href="./src/resources/key-quorums.ts">\_delete</a>(keyQuorumID, { ...params }) -> SuccessResponse</code>
- <code title="patch /v1/key_quorums/{key_quorum_id}">client.keyQuorums.<a href="./src/resources/key-quorums.ts">\_update</a>(keyQuorumID, { ...params }) -> KeyQuorum</code>
- <code title="get /v1/key_quorums/{key_quorum_id}">client.keyQuorums.<a href="./src/resources/key-quorums.ts">get</a>(keyQuorumID) -> KeyQuorum</code>

# Organizations

Types:

- <code><a href="./src/resources/organizations/organizations.ts">Organization</a></code>
- <code><a href="./src/resources/organizations/organizations.ts">OrganizationCreateRequestBody</a></code>
- <code><a href="./src/resources/organizations/organizations.ts">OrganizationDefaultWalletConfigurations</a></code>
- <code><a href="./src/resources/organizations/organizations.ts">OrganizationDefaultWalletConfigurationsUpdate</a></code>
- <code><a href="./src/resources/organizations/organizations.ts">OrganizationUpdateRequestBody</a></code>
- <code><a href="./src/resources/organizations/organizations.ts">OrganizationWalletConfiguration</a></code>
- <code><a href="./src/resources/organizations/organizations.ts">OrganizationsListResponse</a></code>

Methods:

- <code title="post /v1/organizations">client.organizations.<a href="./src/resources/organizations/organizations.ts">create</a>({ ...params }) -> Organization</code>
- <code title="patch /v1/organizations/{organization_id}">client.organizations.<a href="./src/resources/organizations/organizations.ts">update</a>(organizationID, { ...params }) -> Organization</code>
- <code title="get /v1/organizations">client.organizations.<a href="./src/resources/organizations/organizations.ts">list</a>({ ...params }) -> OrganizationsCursor</code>
- <code title="delete /v1/organizations/{organization_id}">client.organizations.<a href="./src/resources/organizations/organizations.ts">delete</a>(organizationID) -> void</code>
- <code title="get /v1/organizations/{organization_id}">client.organizations.<a href="./src/resources/organizations/organizations.ts">get</a>(organizationID) -> Organization</code>

## ExternalFiatAccounts

Methods:

- <code title="post /v1/organizations/{organization_id}/external_fiat_accounts">client.organizations.externalFiatAccounts.<a href="./src/resources/organizations/external-fiat-accounts.ts">create</a>(organizationID, { ...params }) -> OrganizationExternalFiatAccountResponse</code>
- <code title="get /v1/organizations/{organization_id}/external_fiat_accounts">client.organizations.externalFiatAccounts.<a href="./src/resources/organizations/external-fiat-accounts.ts">list</a>(organizationID, { ...params }) -> ListOrganizationExternalFiatAccountsResponse</code>
- <code title="delete /v1/organizations/{organization_id}/external_fiat_accounts/{account_id}">client.organizations.externalFiatAccounts.<a href="./src/resources/organizations/external-fiat-accounts.ts">delete</a>(accountID, { ...params }) -> SuccessResponse</code>
- <code title="get /v1/organizations/{organization_id}/external_fiat_accounts/{account_id}">client.organizations.externalFiatAccounts.<a href="./src/resources/organizations/external-fiat-accounts.ts">get</a>(accountID, { ...params }) -> OrganizationExternalFiatAccountResponse</code>

## KYB

Methods:

- <code title="get /v1/organizations/{organization_id}/kyb">client.organizations.kyb.<a href="./src/resources/organizations/kyb.ts">list</a>(organizationID) -> KYBStatusListResponse</code>
- <code title="post /v1/organizations/{organization_id}/kyb/links">client.organizations.kyb.<a href="./src/resources/organizations/kyb.ts">initiateLinks</a>(organizationID, { ...params }) -> KYBStatusResponse</code>
- <code title="post /v1/organizations/{organization_id}/kyb/tos">client.organizations.kyb.<a href="./src/resources/organizations/kyb.ts">initiateTos</a>(organizationID, { ...params }) -> KyxTosResponse</code>
- <code title="post /v1/organizations/{organization_id}/kyb/submit">client.organizations.kyb.<a href="./src/resources/organizations/kyb.ts">submit</a>(organizationID, { ...params }) -> KYBStatusResponse</code>

# Policies

Types:

- <code><a href="./src/resources/policies/policies.ts">AbiParameter</a></code>
- <code><a href="./src/resources/policies/policies.ts">AbiSchema</a></code>
- <code><a href="./src/resources/policies/policies.ts">ActionRequestBodyCondition</a></code>
- <code><a href="./src/resources/policies/policies.ts">AggregationCondition</a></code>
- <code><a href="./src/resources/policies/policies.ts">ConditionOperator</a></code>
- <code><a href="./src/resources/policies/policies.ts">ConditionSet</a></code>
- <code><a href="./src/resources/policies/policies.ts">ConditionSetAuthorizationHeaders</a></code>
- <code><a href="./src/resources/policies/policies.ts">ConditionSetItem</a></code>
- <code><a href="./src/resources/policies/policies.ts">ConditionSetItemRequestParams</a></code>
- <code><a href="./src/resources/policies/policies.ts">ConditionSetItemValueInput</a></code>
- <code><a href="./src/resources/policies/policies.ts">ConditionSetItems</a></code>
- <code><a href="./src/resources/policies/policies.ts">ConditionSetItemsRequestBody</a></code>
- <code><a href="./src/resources/policies/policies.ts">ConditionSetItemsResponse</a></code>
- <code><a href="./src/resources/policies/policies.ts">ConditionSetRequestBody</a></code>
- <code><a href="./src/resources/policies/policies.ts">ConditionSetRequestParams</a></code>
- <code><a href="./src/resources/policies/policies.ts">ConditionValue</a></code>
- <code><a href="./src/resources/policies/policies.ts">Ethereum7702AuthorizationCondition</a></code>
- <code><a href="./src/resources/policies/policies.ts">EthereumCalldataCondition</a></code>
- <code><a href="./src/resources/policies/policies.ts">EthereumTransactionCondition</a></code>
- <code><a href="./src/resources/policies/policies.ts">EthereumTransactionConditionField</a></code>
- <code><a href="./src/resources/policies/policies.ts">EthereumTypedDataDomainCondition</a></code>
- <code><a href="./src/resources/policies/policies.ts">EthereumTypedDataDomainConditionField</a></code>
- <code><a href="./src/resources/policies/policies.ts">EthereumTypedDataMessageCondition</a></code>
- <code><a href="./src/resources/policies/policies.ts">MessageSigningCondition</a></code>
- <code><a href="./src/resources/policies/policies.ts">MessageSigningField</a></code>
- <code><a href="./src/resources/policies/policies.ts">PoliciesResponse</a></code>
- <code><a href="./src/resources/policies/policies.ts">Policy</a></code>
- <code><a href="./src/resources/policies/policies.ts">PolicyAction</a></code>
- <code><a href="./src/resources/policies/policies.ts">PolicyAuthorizationHeaders</a></code>
- <code><a href="./src/resources/policies/policies.ts">PolicyCondition</a></code>
- <code><a href="./src/resources/policies/policies.ts">PolicyListItem</a></code>
- <code><a href="./src/resources/policies/policies.ts">PolicyMethod</a></code>
- <code><a href="./src/resources/policies/policies.ts">PolicyRequestBody</a></code>
- <code><a href="./src/resources/policies/policies.ts">PolicyRuleRequestBody</a></code>
- <code><a href="./src/resources/policies/policies.ts">PolicyRuleRequestParams</a></code>
- <code><a href="./src/resources/policies/policies.ts">PolicyRuleResponse</a></code>
- <code><a href="./src/resources/policies/policies.ts">SolanaIdl</a></code>
- <code><a href="./src/resources/policies/policies.ts">SolanaInstructionDataCondition</a></code>
- <code><a href="./src/resources/policies/policies.ts">SolanaProgramInstructionCondition</a></code>
- <code><a href="./src/resources/policies/policies.ts">SolanaSystemProgramInstructionCondition</a></code>
- <code><a href="./src/resources/policies/policies.ts">SolanaSystemProgramInstructionConditionField</a></code>
- <code><a href="./src/resources/policies/policies.ts">SolanaTokenProgramInstructionCondition</a></code>
- <code><a href="./src/resources/policies/policies.ts">SolanaTokenProgramInstructionConditionField</a></code>
- <code><a href="./src/resources/policies/policies.ts">SuiTransactionCommandCondition</a></code>
- <code><a href="./src/resources/policies/policies.ts">SuiTransactionCommandOperator</a></code>
- <code><a href="./src/resources/policies/policies.ts">SuiTransferObjectsCommandCondition</a></code>
- <code><a href="./src/resources/policies/policies.ts">SuiTransferObjectsCommandField</a></code>
- <code><a href="./src/resources/policies/policies.ts">SystemCondition</a></code>
- <code><a href="./src/resources/policies/policies.ts">TempoTransactionCondition</a></code>
- <code><a href="./src/resources/policies/policies.ts">TempoTransactionConditionField</a></code>
- <code><a href="./src/resources/policies/policies.ts">TronCalldataCondition</a></code>
- <code><a href="./src/resources/policies/policies.ts">TronTransactionCondition</a></code>
- <code><a href="./src/resources/policies/policies.ts">TronTransactionConditionField</a></code>
- <code><a href="./src/resources/policies/policies.ts">TypedDataInput</a></code>
- <code><a href="./src/resources/policies/policies.ts">UpdateConditionSetItemRequestBody</a></code>
- <code><a href="./src/resources/policies/policies.ts">UpdateConditionSetRequestBody</a></code>
- <code><a href="./src/resources/policies/policies.ts">XrplTransactionCondition</a></code>
- <code><a href="./src/resources/policies/policies.ts">XrplTransactionConditionField</a></code>

Methods:

- <code title="post /v1/policies">client.policies.<a href="./src/resources/policies/policies.ts">create</a>({ ...params }) -> Policy</code>
- <code title="get /v1/policies">client.policies.<a href="./src/resources/policies/policies.ts">list</a>({ ...params }) -> PolicyListItemsCursor</code>
- <code title="post /v1/policies/{policy_id}/rules">client.policies.<a href="./src/resources/policies/policies.ts">\_createRule</a>(policyID, { ...params }) -> PolicyRuleResponse</code>
- <code title="delete /v1/policies/{policy_id}">client.policies.<a href="./src/resources/policies/policies.ts">\_delete</a>(policyID, { ...params }) -> SuccessResponse</code>
- <code title="delete /v1/policies/{policy_id}/rules/{rule_id}">client.policies.<a href="./src/resources/policies/policies.ts">\_deleteRule</a>(ruleID, { ...params }) -> SuccessResponse</code>
- <code title="patch /v1/policies/{policy_id}">client.policies.<a href="./src/resources/policies/policies.ts">\_update</a>(policyID, { ...params }) -> Policy</code>
- <code title="patch /v1/policies/{policy_id}/rules/{rule_id}">client.policies.<a href="./src/resources/policies/policies.ts">\_updateRule</a>(ruleID, { ...params }) -> PolicyRuleResponse</code>
- <code title="get /v1/policies/{policy_id}">client.policies.<a href="./src/resources/policies/policies.ts">get</a>(policyID) -> Policy</code>
- <code title="get /v1/policies/{policy_id}/rules/{rule_id}">client.policies.<a href="./src/resources/policies/policies.ts">getRule</a>(ruleID, { ...params }) -> PolicyRuleResponse</code>

## ConditionSets

Types:

- <code><a href="./src/resources/policies/condition-sets.ts">ConditionSetsResponse</a></code>

Methods:

- <code title="get /v1/condition_sets">client.policies.conditionSets.<a href="./src/resources/policies/condition-sets.ts">list</a>({ ...params }) -> ConditionSetsCursor</code>

# Transactions

Types:

- <code><a href="./src/resources/transactions.ts">BlockchainTransactionStatus</a></code>
- <code><a href="./src/resources/transactions.ts">Transaction</a></code>
- <code><a href="./src/resources/transactions.ts">TransactionList</a></code>
- <code><a href="./src/resources/transactions.ts">TransactionScanningAssetDiff</a></code>
- <code><a href="./src/resources/transactions.ts">TransactionScanningAssetInfo</a></code>
- <code><a href="./src/resources/transactions.ts">TransactionScanningAssetValue</a></code>
- <code><a href="./src/resources/transactions.ts">TransactionScanningCalldata</a></code>
- <code><a href="./src/resources/transactions.ts">TransactionScanningExposure</a></code>
- <code><a href="./src/resources/transactions.ts">TransactionScanningMetadata</a></code>
- <code><a href="./src/resources/transactions.ts">TransactionScanningParams</a></code>
- <code><a href="./src/resources/transactions.ts">TransactionScanningRequestBody</a></code>
- <code><a href="./src/resources/transactions.ts">TransactionScanningResponseBody</a></code>
- <code><a href="./src/resources/transactions.ts">TransactionScanningRpcRequest</a></code>
- <code><a href="./src/resources/transactions.ts">TransactionScanningSimulationErrorResult</a></code>
- <code><a href="./src/resources/transactions.ts">TransactionScanningSimulationResult</a></code>
- <code><a href="./src/resources/transactions.ts">TransactionScanningSimulationSuccessResult</a></code>
- <code><a href="./src/resources/transactions.ts">TransactionScanningValidationErrorResult</a></code>
- <code><a href="./src/resources/transactions.ts">TransactionScanningValidationResult</a></code>
- <code><a href="./src/resources/transactions.ts">TransactionScanningValidationSuccessResult</a></code>

Methods:

- <code title="get /v1/transactions/{transaction_id}">client.transactions.<a href="./src/resources/transactions.ts">get</a>(transactionID) -> Transaction</code>

# Users

Types:

- <code><a href="./src/resources/users/users.ts">AuthenticatedUser</a></code>
- <code><a href="./src/resources/users/users.ts">ClientSessionUpdateAction</a></code>
- <code><a href="./src/resources/users/users.ts">CrossAppEmbeddedWallet</a></code>
- <code><a href="./src/resources/users/users.ts">CrossAppSmartWallet</a></code>
- <code><a href="./src/resources/users/users.ts">CustomMetadata</a></code>
- <code><a href="./src/resources/users/users.ts">EmailMfaMethod</a></code>
- <code><a href="./src/resources/users/users.ts">EmbeddedWalletRecoveryMethod</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccount</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountAppleInput</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountAppleOAuth</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountAuthorizationKey</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountBaseWallet</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountBaseWalletType</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountBitcoinSegwitEmbeddedWallet</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountBitcoinTaprootEmbeddedWallet</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountCrossApp</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountCurveSigningEmbeddedWallet</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountCustomJwtInput</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountCustomJwt</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountCustomOAuth</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountDiscordInput</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountDiscordOAuth</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountEmail</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountEmailInput</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountEmbeddedWallet</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountEmbeddedWalletWithID</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountEthereum</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountEthereumEmbeddedWallet</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountFarcaster</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountFarcasterInput</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountGitHubInput</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountGitHubOAuth</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountGoogleInput</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountGoogleOAuth</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountInput</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountInstagramInput</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountInstagramOAuth</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountLineInput</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountLineOAuth</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountLinkedInInput</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountLinkedInOAuth</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountPasskey</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountPasskeyCredentialDeviceType</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountPasskeyInput</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountPhone</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountPhoneInput</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountSmartWallet</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountSolana</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountSolanaEmbeddedWallet</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountSpotifyInput</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountSpotifyOAuth</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountTelegram</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountTelegramInput</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountTiktokInput</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountTiktokOAuth</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountTwitchInput</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountTwitchOAuth</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountTwitterInput</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountTwitterOAuth</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountType</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedAccountWalletInput</a></code>
- <code><a href="./src/resources/users/users.ts">LinkedMfaMethod</a></code>
- <code><a href="./src/resources/users/users.ts">OAuthTokens</a></code>
- <code><a href="./src/resources/users/users.ts">PasskeyMfaMethod</a></code>
- <code><a href="./src/resources/users/users.ts">PatchUsersCustomMetadata</a></code>
- <code><a href="./src/resources/users/users.ts">SMSMfaMethod</a></code>
- <code><a href="./src/resources/users/users.ts">TotpMfaMethod</a></code>
- <code><a href="./src/resources/users/users.ts">User</a></code>
- <code><a href="./src/resources/users/users.ts">UserBatchCreateInput</a></code>
- <code><a href="./src/resources/users/users.ts">UserWithIdentityToken</a></code>

Methods:

- <code title="post /v1/users">client.users.<a href="./src/resources/users/users.ts">create</a>({ ...params }) -> User</code>
- <code title="get /v1/users">client.users.<a href="./src/resources/users/users.ts">list</a>({ ...params }) -> UsersCursor</code>
- <code title="delete /v1/users/{user_id}">client.users.<a href="./src/resources/users/users.ts">delete</a>(userID) -> void</code>
- <code title="get /v1/users/{user_id}">client.users.<a href="./src/resources/users/users.ts">\_get</a>(userID) -> User</code>
- <code title="post /v1/users/{user_id}/freeze">client.users.<a href="./src/resources/users/users.ts">freeze</a>(userID) -> SuccessResponse</code>
- <code title="post /v1/users/custom_auth/id">client.users.<a href="./src/resources/users/users.ts">getByCustomAuthID</a>({ ...params }) -> User</code>
- <code title="post /v1/users/discord/username">client.users.<a href="./src/resources/users/users.ts">getByDiscordUsername</a>({ ...params }) -> User</code>
- <code title="post /v1/users/email/address">client.users.<a href="./src/resources/users/users.ts">getByEmailAddress</a>({ ...params }) -> User</code>
- <code title="post /v1/users/farcaster/fid">client.users.<a href="./src/resources/users/users.ts">getByFarcasterID</a>({ ...params }) -> User</code>
- <code title="post /v1/users/github/username">client.users.<a href="./src/resources/users/users.ts">getByGitHubUsername</a>({ ...params }) -> User</code>
- <code title="post /v1/users/phone/number">client.users.<a href="./src/resources/users/users.ts">getByPhoneNumber</a>({ ...params }) -> User</code>
- <code title="post /v1/users/smart_wallet/address">client.users.<a href="./src/resources/users/users.ts">getBySmartWalletAddress</a>({ ...params }) -> User</code>
- <code title="post /v1/users/telegram/telegram_user_id">client.users.<a href="./src/resources/users/users.ts">getByTelegramUserID</a>({ ...params }) -> User</code>
- <code title="post /v1/users/telegram/username">client.users.<a href="./src/resources/users/users.ts">getByTelegramUsername</a>({ ...params }) -> User</code>
- <code title="post /v1/users/twitter/subject">client.users.<a href="./src/resources/users/users.ts">getByTwitterSubject</a>({ ...params }) -> User</code>
- <code title="post /v1/users/twitter/username">client.users.<a href="./src/resources/users/users.ts">getByTwitterUsername</a>({ ...params }) -> User</code>
- <code title="post /v1/users/wallet/address">client.users.<a href="./src/resources/users/users.ts">getByWalletAddress</a>({ ...params }) -> User</code>
- <code title="post /v1/users/{user_id}/wallets">client.users.<a href="./src/resources/users/users.ts">pregenerateWallets</a>(userID, { ...params }) -> User</code>
- <code title="post /v1/users/search">client.users.<a href="./src/resources/users/users.ts">search</a>({ ...params }) -> User</code>
- <code title="post /v1/users/{user_id}/custom_metadata">client.users.<a href="./src/resources/users/users.ts">setCustomMetadata</a>(userID, { ...params }) -> User</code>
- <code title="delete /v1/users/{user_id}/freeze">client.users.<a href="./src/resources/users/users.ts">unfreeze</a>(userID) -> SuccessResponse</code>
- <code title="post /v1/users/{user_id}/accounts/unlink">client.users.<a href="./src/resources/users/users.ts">unlinkLinkedAccount</a>(userID, { ...params }) -> User</code>

## Earn

### Tmmf

Methods:

- <code title="get /v1/users/{user_id}/earn/tmmf">client.users.earn.tmmf.<a href="./src/resources/users/earn/tmmf.ts">get</a>(userID, { ...params }) -> TmmfUserResponse</code>

## ExternalFiatAccounts

Methods:

- <code title="post /v1/users/{user_id}/external_fiat_accounts">client.users.externalFiatAccounts.<a href="./src/resources/users/external-fiat-accounts.ts">create</a>(userID, { ...params }) -> ExternalFiatAccountResponse</code>
- <code title="get /v1/users/{user_id}/external_fiat_accounts">client.users.externalFiatAccounts.<a href="./src/resources/users/external-fiat-accounts.ts">list</a>(userID, { ...params }) -> ListExternalFiatAccountsResponse</code>
- <code title="delete /v1/users/{user_id}/external_fiat_accounts/{account_id}">client.users.externalFiatAccounts.<a href="./src/resources/users/external-fiat-accounts.ts">delete</a>(accountID, { ...params }) -> SuccessResponse</code>
- <code title="get /v1/users/{user_id}/external_fiat_accounts/{account_id}">client.users.externalFiatAccounts.<a href="./src/resources/users/external-fiat-accounts.ts">get</a>(accountID, { ...params }) -> ExternalFiatAccountResponse</code>

## KYC

Methods:

- <code title="get /v1/users/{user_id}/kyc">client.users.kyc.<a href="./src/resources/users/kyc.ts">list</a>(userID) -> KYCStatusListResponse</code>
- <code title="post /v1/users/{user_id}/kyc/links">client.users.kyc.<a href="./src/resources/users/kyc.ts">initiateLinks</a>(userID, { ...params }) -> KYCStatusResponse</code>
- <code title="post /v1/users/{user_id}/kyc/tos">client.users.kyc.<a href="./src/resources/users/kyc.ts">initiateTos</a>(userID, { ...params }) -> KyxTosResponse</code>
- <code title="post /v1/users/{user_id}/kyc/submit">client.users.kyc.<a href="./src/resources/users/kyc.ts">submit</a>(userID, { ...params }) -> KYCStatusResponse</code>

## Mfa

Types:

- <code><a href="./src/resources/users/mfa/mfa.ts">EmailMfaEnrollmentInitRequestBody</a></code>
- <code><a href="./src/resources/users/mfa/mfa.ts">EmailMfaVerifyRequestBody</a></code>
- <code><a href="./src/resources/users/mfa/mfa.ts">MfaPasskeyAssertionResponse</a></code>
- <code><a href="./src/resources/users/mfa/mfa.ts">MfaPasskeyAttestationResponse</a></code>
- <code><a href="./src/resources/users/mfa/mfa.ts">MfaPasskeyAuthenticatorEnrollmentOptions</a></code>
- <code><a href="./src/resources/users/mfa/mfa.ts">MfaPasskeyAuthenticatorEnrollmentResponse</a></code>
- <code><a href="./src/resources/users/mfa/mfa.ts">MfaPasskeyAuthenticatorSelection</a></code>
- <code><a href="./src/resources/users/mfa/mfa.ts">MfaPasskeyAuthenticatorVerifyOptions</a></code>
- <code><a href="./src/resources/users/mfa/mfa.ts">MfaPasskeyAuthenticatorVerifyResponse</a></code>
- <code><a href="./src/resources/users/mfa/mfa.ts">MfaPasskeyClientExtensionResults</a></code>
- <code><a href="./src/resources/users/mfa/mfa.ts">MfaPasskeyCredPropsResult</a></code>
- <code><a href="./src/resources/users/mfa/mfa.ts">MfaPasskeyCredentialDescriptor</a></code>
- <code><a href="./src/resources/users/mfa/mfa.ts">MfaPasskeyEnrollmentExtensions</a></code>
- <code><a href="./src/resources/users/mfa/mfa.ts">MfaPasskeyPubKeyCredParam</a></code>
- <code><a href="./src/resources/users/mfa/mfa.ts">MfaPasskeyRelyingParty</a></code>
- <code><a href="./src/resources/users/mfa/mfa.ts">MfaPasskeyUser</a></code>
- <code><a href="./src/resources/users/mfa/mfa.ts">MfaPasskeyVerifyExtensions</a></code>
- <code><a href="./src/resources/users/mfa/mfa.ts">MfaVerificationResponse</a></code>
- <code><a href="./src/resources/users/mfa/mfa.ts">PasskeyMfaEnrollmentInitResponse</a></code>
- <code><a href="./src/resources/users/mfa/mfa.ts">PasskeyMfaEnrollmentVerifyRequestBody</a></code>
- <code><a href="./src/resources/users/mfa/mfa.ts">PasskeyMfaInitRequestBody</a></code>
- <code><a href="./src/resources/users/mfa/mfa.ts">PasskeyMfaVerificationInitResponse</a></code>
- <code><a href="./src/resources/users/mfa/mfa.ts">PasskeyMfaVerificationVerifyRequestBody</a></code>
- <code><a href="./src/resources/users/mfa/mfa.ts">SMSMfaEnrollmentInitRequestBody</a></code>
- <code><a href="./src/resources/users/mfa/mfa.ts">SMSMfaVerifyRequestBody</a></code>
- <code><a href="./src/resources/users/mfa/mfa.ts">TotpMfaEnrollmentInitResponse</a></code>
- <code><a href="./src/resources/users/mfa/mfa.ts">TotpMfaEnrollmentOptions</a></code>
- <code><a href="./src/resources/users/mfa/mfa.ts">TotpMfaVerifyRequestBody</a></code>

### Email

#### Enrollment

Methods:

- <code title="post /v1/users/{user_id}/mfa/email/enrollment/init">client.users.mfa.email.enrollment.<a href="./src/resources/users/mfa/email/enrollment.ts">init</a>(userID, { ...params }) -> SuccessResponse</code>
- <code title="post /v1/users/{user_id}/mfa/email/enrollment/verify">client.users.mfa.email.enrollment.<a href="./src/resources/users/mfa/email/enrollment.ts">verify</a>(userID, { ...params }) -> MfaVerificationResponse</code>

#### Verification

Methods:

- <code title="post /v1/users/{user_id}/mfa/email/verification/init">client.users.mfa.email.verification.<a href="./src/resources/users/mfa/email/verification.ts">init</a>(userID, { ...params }) -> SuccessResponse</code>
- <code title="post /v1/users/{user_id}/mfa/email/verification/verify">client.users.mfa.email.verification.<a href="./src/resources/users/mfa/email/verification.ts">verify</a>(userID, { ...params }) -> MfaVerificationResponse</code>

### Passkey

#### Enrollment

Methods:

- <code title="post /v1/users/{user_id}/mfa/passkey/enrollment/init">client.users.mfa.passkey.enrollment.<a href="./src/resources/users/mfa/passkey/enrollment.ts">init</a>(userID, { ...params }) -> PasskeyMfaEnrollmentInitResponse</code>
- <code title="post /v1/users/{user_id}/mfa/passkey/enrollment/verify">client.users.mfa.passkey.enrollment.<a href="./src/resources/users/mfa/passkey/enrollment.ts">verify</a>(userID, { ...params }) -> MfaVerificationResponse</code>

#### Verification

Methods:

- <code title="post /v1/users/{user_id}/mfa/passkey/verification/init">client.users.mfa.passkey.verification.<a href="./src/resources/users/mfa/passkey/verification.ts">init</a>(userID, { ...params }) -> PasskeyMfaVerificationInitResponse</code>
- <code title="post /v1/users/{user_id}/mfa/passkey/verification/verify">client.users.mfa.passkey.verification.<a href="./src/resources/users/mfa/passkey/verification.ts">verify</a>(userID, { ...params }) -> MfaVerificationResponse</code>

### SMS

#### Enrollment

Methods:

- <code title="post /v1/users/{user_id}/mfa/sms/enrollment/init">client.users.mfa.sms.enrollment.<a href="./src/resources/users/mfa/sms/enrollment.ts">init</a>(userID, { ...params }) -> SuccessResponse</code>
- <code title="post /v1/users/{user_id}/mfa/sms/enrollment/verify">client.users.mfa.sms.enrollment.<a href="./src/resources/users/mfa/sms/enrollment.ts">verify</a>(userID, { ...params }) -> MfaVerificationResponse</code>

#### Verification

Methods:

- <code title="post /v1/users/{user_id}/mfa/sms/verification/init">client.users.mfa.sms.verification.<a href="./src/resources/users/mfa/sms/verification.ts">init</a>(userID, { ...params }) -> SuccessResponse</code>
- <code title="post /v1/users/{user_id}/mfa/sms/verification/verify">client.users.mfa.sms.verification.<a href="./src/resources/users/mfa/sms/verification.ts">verify</a>(userID, { ...params }) -> MfaVerificationResponse</code>

### Totp

#### Enrollment

Methods:

- <code title="post /v1/users/{user_id}/mfa/totp/enrollment/init">client.users.mfa.totp.enrollment.<a href="./src/resources/users/mfa/totp/enrollment.ts">init</a>(userID, { ...params }) -> TotpMfaEnrollmentInitResponse</code>
- <code title="post /v1/users/{user_id}/mfa/totp/enrollment/verify">client.users.mfa.totp.enrollment.<a href="./src/resources/users/mfa/totp/enrollment.ts">verify</a>(userID, { ...params }) -> MfaVerificationResponse</code>

#### Verification

Methods:

- <code title="post /v1/users/{user_id}/mfa/totp/verification/verify">client.users.mfa.totp.verification.<a href="./src/resources/users/mfa/totp/verification.ts">verify</a>(userID, { ...params }) -> MfaVerificationResponse</code>

# WalletAutomations

Types:

- <code><a href="./src/resources/wallet-automations.ts">AutomationActionConfig</a></code>
- <code><a href="./src/resources/wallet-automations.ts">AutomationActionConfigInput</a></code>
- <code><a href="./src/resources/wallet-automations.ts">AutomationAssetFilter</a></code>
- <code><a href="./src/resources/wallet-automations.ts">AutomationAssetFilterAll</a></code>
- <code><a href="./src/resources/wallet-automations.ts">AutomationAssetFilterExclude</a></code>
- <code><a href="./src/resources/wallet-automations.ts">AutomationAssetFilterInclude</a></code>
- <code><a href="./src/resources/wallet-automations.ts">AutomationAssetFilterInput</a></code>
- <code><a href="./src/resources/wallet-automations.ts">AutomationAssetFilterInputExclude</a></code>
- <code><a href="./src/resources/wallet-automations.ts">AutomationAssetFilterInputInclude</a></code>
- <code><a href="./src/resources/wallet-automations.ts">AutomationAssetSpec</a></code>
- <code><a href="./src/resources/wallet-automations.ts">AutomationAssetSpecInput</a></code>
- <code><a href="./src/resources/wallet-automations.ts">AutomationConfig</a></code>
- <code><a href="./src/resources/wallet-automations.ts">AutomationConfigInput</a></code>
- <code><a href="./src/resources/wallet-automations.ts">AutomationDepositTriggerConfig</a></code>
- <code><a href="./src/resources/wallet-automations.ts">AutomationDepositTriggerConfigInput</a></code>
- <code><a href="./src/resources/wallet-automations.ts">AutomationDestinationAsset</a></code>
- <code><a href="./src/resources/wallet-automations.ts">AutomationDestinationAssetInput</a></code>
- <code><a href="./src/resources/wallet-automations.ts">AutomationEarnDepositActionConfig</a></code>
- <code><a href="./src/resources/wallet-automations.ts">AutomationEarnDepositActionConfigInput</a></code>
- <code><a href="./src/resources/wallet-automations.ts">AutomationSwapActionConfig</a></code>
- <code><a href="./src/resources/wallet-automations.ts">AutomationSwapActionConfigInput</a></code>
- <code><a href="./src/resources/wallet-automations.ts">AutomationTriggerConfig</a></code>
- <code><a href="./src/resources/wallet-automations.ts">AutomationTriggerConfigInput</a></code>
- <code><a href="./src/resources/wallet-automations.ts">CreateAutomationRequestBody</a></code>
- <code><a href="./src/resources/wallet-automations.ts">SwapAttachmentParams</a></code>
- <code><a href="./src/resources/wallet-automations.ts">UpdateAutomationRequestBody</a></code>
- <code><a href="./src/resources/wallet-automations.ts">WalletAutomationExecutionListResponse</a></code>
- <code><a href="./src/resources/wallet-automations.ts">WalletAutomationExecutionResponse</a></code>
- <code><a href="./src/resources/wallet-automations.ts">WalletAutomationExecutionStatus</a></code>
- <code><a href="./src/resources/wallet-automations.ts">WalletAutomationListResponse</a></code>
- <code><a href="./src/resources/wallet-automations.ts">WalletAutomationReindexAssetResult</a></code>
- <code><a href="./src/resources/wallet-automations.ts">WalletAutomationReindexAssetStatus</a></code>
- <code><a href="./src/resources/wallet-automations.ts">WalletAutomationReindexCaip2</a></code>
- <code><a href="./src/resources/wallet-automations.ts">WalletAutomationReindexRequestBody</a></code>
- <code><a href="./src/resources/wallet-automations.ts">WalletAutomationReindexResponse</a></code>
- <code><a href="./src/resources/wallet-automations.ts">WalletAutomationResponse</a></code>
- <code><a href="./src/resources/wallet-automations.ts">WalletAutomationStatus</a></code>
- <code><a href="./src/resources/wallet-automations.ts">WalletAutomationSuccessResponse</a></code>

Methods:

- <code title="post /v1/wallet_automations">client.walletAutomations.<a href="./src/resources/wallet-automations.ts">create</a>({ ...params }) -> WalletAutomationResponse</code>
- <code title="patch /v1/wallet_automations/{automation_id}">client.walletAutomations.<a href="./src/resources/wallet-automations.ts">update</a>(automationID, { ...params }) -> WalletAutomationResponse</code>
- <code title="get /v1/wallet_automations">client.walletAutomations.<a href="./src/resources/wallet-automations.ts">list</a>({ ...params }) -> WalletAutomationResponsesCursor</code>
- <code title="delete /v1/wallet_automations/{automation_id}">client.walletAutomations.<a href="./src/resources/wallet-automations.ts">delete</a>(automationID) -> WalletAutomationSuccessResponse</code>
- <code title="get /v1/wallet_automations/{automation_id}">client.walletAutomations.<a href="./src/resources/wallet-automations.ts">get</a>(automationID) -> WalletAutomationResponse</code>
- <code title="get /v1/wallet_automations/executions">client.walletAutomations.<a href="./src/resources/wallet-automations.ts">listExecutions</a>({ ...params }) -> WalletAutomationExecutionResponsesCursor</code>
- <code title="post /v1/wallet_automations/reindex">client.walletAutomations.<a href="./src/resources/wallet-automations.ts">reindex</a>({ ...params }) -> WalletAutomationReindexResponse</code>

# Wallets

Types:

- <code><a href="./src/resources/wallets/wallets.ts">AccessListEntry</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">AdditionalSignerInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">AdditionalSignerItemInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">Address</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">AdvancedSwapPlatformFee</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">AdvancedSwapRequestBody</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">AdvancedSwapResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">AmountType</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">AptosBcsHex</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">AptosRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">AptosRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">AptosSignTransactionRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">AptosSignTransactionRpcInputParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">AptosSignTransactionRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">AptosSignTransactionRpcResponseData</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">AptosSignedTransactionBcsHex</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">AttachWalletAutomationRequestBody</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">AttachedWalletAutomation</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">AuthorizationKeyDashboardResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">AuthorizationKeyResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">AuthorizationKeyRole</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">CreateCryptoDepositAccountRequestBody</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">CreateCryptoDepositAccountResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">CreateCryptoDepositAccountWithConfigRequestBody</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">CreateCryptoDepositAccountWithRouteRequestBody</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">CryptoDepositAccountCaip2</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">CryptoDepositAccountChain</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">CryptoDepositAccountConfigResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">CryptoDepositAccountConfigSearchResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">CryptoDepositAccountSearchCurrency</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">CryptoDepositAccountSourceChain</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">CryptoDepositAccountSourceCurrency</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">CryptoDepositAddressRoute</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">CryptoDepositAddressStrategy</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">CryptoDepositAsset</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">CryptoDepositAssetFilter</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">CryptoDepositAssetFilterAll</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">CryptoDepositAssetFilterExclude</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">CryptoDepositAssetFilterInclude</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">CurveSigningChainType</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">CurveType</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">CustodialWallet</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">CustodialWalletChain</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">CustodialWalletChainType</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">CustodialWalletCreateInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">CustodialWalletProvider</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">CustomTokenTransferSource</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">DepositAccountCryptoQuoteAmount</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">DepositAccountCryptoQuoteAsset</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">DepositAccountCryptoQuoteRequestBody</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">DepositAccountCryptoQuoteResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">DerivationInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">DetachWalletAutomationRequestBody</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">DeveloperFee</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EncryptedAuthorizationKey</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EncryptedBoundAuthenticateResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EncryptedWalletAuthenticateResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EntityID</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumPersonalSignRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumPersonalSignRpcInputParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumPersonalSignRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumPersonalSignRpcResponseData</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSecp256k1SignRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSecp256k1SignRpcInputParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSecp256k1SignRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSecp256k1SignRpcResponseData</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSendCallsCall</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSendCallsRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSendCallsRpcInputParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSendCallsRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSendCallsRpcResponseData</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSendTransactionRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSendTransactionRpcInputParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSendTransactionRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSendTransactionRpcResponseData</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSign7702Authorization</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSign7702AuthorizationRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSign7702AuthorizationRpcInputParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSign7702AuthorizationRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSign7702AuthorizationRpcResponseData</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSignTransactionRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSignTransactionRpcInputParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSignTransactionRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSignTransactionRpcResponseData</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSignTypedDataRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSignTypedDataRpcInputParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSignTypedDataRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSignTypedDataRpcResponseData</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSignUserOperationRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSignUserOperationRpcInputParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSignUserOperationRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumSignUserOperationRpcResponseData</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">EthereumTypedDataInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">ExportPrivateKeyRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">ExportPrivateKeyRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">ExportSeedPhraseRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">ExportSeedPhraseRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">ExportType</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">ExtendedChainType</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">FeeConfiguration</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">FeeLineItem</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">FirstClassChainType</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">Gas</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">GetByWalletAddressRequestBody</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">GetCryptoDepositAccountNextOrderResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">GetCryptoDepositAccountOrderResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">HDInitInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">HDPath</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">HDSubmitInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">HpkeAeadAlgorithm</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">HpkeEncryption</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">HpkeImportConfig</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">Hex</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">IntentBinding</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">ListCryptoDepositAccountsResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">NamedTokenTransferSource</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">NearRpcRequestBody</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">NearRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">NearSignTransactionRpcRequestBody</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">NearSignTransactionRpcRequestBodyParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">NearSignTransactionRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">NearSignTransactionRpcResponseData</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">NearSignedTransactionBorshBase64</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">NearUnsignedTransactionBorshBase64</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">OutputWithPreviousTransactionData</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">PolicyInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">PrivateKeyExportInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">PrivateKeyExportResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">PrivateKeyInitInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">PrivateKeySubmitInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">PrivyFee</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">Quantity</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">RawBoundAuthenticateResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">RawSignBytesEncoding</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">RawSignBytesHashFunction</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">RawSignBytesParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">RawSignHashParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">RawSignInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">RawSignInputParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">RawSignResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">RawSignResponseData</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">RawWalletAuthenticateResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">RecipientPublicKey</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">RelayerFee</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">RpcSponsorAsset</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">RpcSponsorOptions</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SeedPhraseExportInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SeedPhraseExportResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SignatureOptions</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SignatureType</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SigningAlgorithm</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SolanaRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SolanaRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SolanaSignAndSendTransactionRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SolanaSignAndSendTransactionRpcInputParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SolanaSignAndSendTransactionRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SolanaSignAndSendTransactionRpcResponseData</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SolanaSignMessageRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SolanaSignMessageRpcInputParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SolanaSignMessageRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SolanaSignMessageRpcResponseData</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SolanaSignTransactionRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SolanaSignTransactionRpcInputParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SolanaSignTransactionRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SolanaSignTransactionRpcResponseData</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SolanaWalletDerivationStrategy</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkBalance</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkClaimStaticDepositRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkClaimStaticDepositRpcInputParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkClaimStaticDepositRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkClaimStaticDepositRpcResponseData</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkCoopExitFeeQuote</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkCoopExitRequest</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkCreateLightningInvoiceRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkCreateLightningInvoiceRpcInputParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkCreateLightningInvoiceRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkCurrencyAmount</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkExitSpeed</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkGetBalanceRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkGetBalanceRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkGetClaimStaticDepositQuoteRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkGetClaimStaticDepositQuoteRpcInputParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkGetClaimStaticDepositQuoteRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkGetClaimStaticDepositQuoteRpcResponseData</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkGetStaticDepositAddressRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkGetStaticDepositAddressRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkGetStaticDepositAddressRpcResponseData</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkGetWithdrawalFeeQuoteRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkGetWithdrawalFeeQuoteRpcInputParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkGetWithdrawalFeeQuoteRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkLightningFee</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkLightningReceiveRequest</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkLightningSendRequest</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkNetwork</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkOutputSelectionStrategy</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkPayLightningInvoiceRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkPayLightningInvoiceRpcInputParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkPayLightningInvoiceRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkSignMessageWithIdentityKeyRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkSignMessageWithIdentityKeyRpcInputParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkSignMessageWithIdentityKeyRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkSignMessageWithIdentityKeyRpcResponseData</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkSigningKeyshare</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkTokenBalance</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkTransfer</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkTransferLeaf</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkTransferRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkTransferRpcInputParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkTransferRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkTransferTokensRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkTransferTokensRpcInputParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkTransferTokensRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkTransferTokensRpcResponseData</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkUserTokenMetadata</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkWalletLeaf</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkWithdrawRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkWithdrawRpcInputParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SparkWithdrawRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SuiCommandName</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">SwapSubmissionStatus</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TempoAaAuthorization</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TempoCall</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TempoFeePayerSignature</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TokenOutput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TokenTransferDestination</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TokenTransferSource</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TotalFeeConfigurationBps</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TransactionChainNameInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TransactionDetail</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TransactionTokenAddressInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TransferCustodyOptions</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TransferInitiation</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TransferInitiationAttestations</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TransferInitiationChannel</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TransferInitiationSubchannel</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TransferQuoteRequestBody</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TransferQuoteResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TransferReceivedTransactionDetail</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TransferRequestBody</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TransferScaAttestation</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TransferScaAuthFactor</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TransferScaAuthFactorCategory</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TransferScaOutcome</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TransferSentTransactionDetail</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TronContract</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TronRawDataForSend</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TronRawDataForSign</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TronRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TronRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TronSendTransactionRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TronSendTransactionRpcInputParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TronSendTransactionRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TronSendTransactionRpcResponseData</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TronSignTransactionRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TronSignTransactionRpcInputParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TronSignTransactionRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TronSignTransactionRpcResponseData</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TronTransferContract</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TronTriggerSmartContract</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TypedDataDomainInputParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TypedDataTypeFieldInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">TypedDataTypesInputParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">UnsignedEthereumTransaction</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">UnsignedStandardEthereumTransaction</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">UnsignedTempoTransaction</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">UserOperationInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">UserSigningKeyBinding</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">Wallet</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletActionNonce</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletAdditionalSigner</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletAdditionalSignerItem</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletAPIRegisterAuthorizationKeyInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletAPIRevokeAuthorizationKeyInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletAsset</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletAssetChainNameInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletAuthenticateBoundEncryptedRequestBody</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletAuthenticateBoundRequestBody</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletAuthenticateBoundUnencryptedRequestBody</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletAuthenticateIntentsResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletAuthenticateRequestBody</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletAuthenticateWithJwtResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletAuthorizationHeaders</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletAutomationAttachmentListResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletAutomationAttachmentResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletBatchCreateInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletBatchCreateResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletBatchCreateResult</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletBatchItemInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletChainType</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletCreateWalletsWithRecoveryResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletCustodian</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletEntity</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletEntityAssignmentRequestBody</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletEntityAssignmentResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletEntityType</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletEntropyType</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletEthereumAsset</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletExportRequestBody</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletExportResponseBody</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletImportInitResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletImportSupportedChains</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletImportSupportedEntropyTypes</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletRevokeResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletRpcRequestBody</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletSolanaAsset</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletTronAsset</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletUpdateRequestBody</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">XrplRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">XrplRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">XrplSignTransactionRpcInput</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">XrplSignTransactionRpcInputParams</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">XrplSignTransactionRpcResponse</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">XrplSignTransactionRpcResponseData</a></code>
- <code><a href="./src/resources/wallets/wallets.ts">WalletInitImportResponse</a></code>

Methods:

- <code title="post /v1/wallets">client.wallets.<a href="./src/resources/wallets/wallets.ts">create</a>({ ...params }) -> Wallet</code>
- <code title="get /v1/wallets">client.wallets.<a href="./src/resources/wallets/wallets.ts">list</a>({ ...params }) -> WalletsCursor</code>
- <code title="post /v1/wallets/{wallet_id}/automations/attach">client.wallets.<a href="./src/resources/wallets/wallets.ts">\_attachAutomations</a>(walletID, { ...params }) -> WalletAutomationAttachmentListResponse</code>
- <code title="post /v1/wallets/{wallet_id}/automations/detach">client.wallets.<a href="./src/resources/wallets/wallets.ts">\_detachAutomations</a>(walletID, { ...params }) -> WalletAutomationSuccessResponse</code>
- <code title="post /v1/wallets/{wallet_id}/export">client.wallets.<a href="./src/resources/wallets/wallets.ts">\_export</a>(walletID, { ...params }) -> WalletExportResponseBody</code>
- <code title="post /v1/wallets/import/init">client.wallets.<a href="./src/resources/wallets/wallets.ts">\_initImport</a>({ ...params }) -> WalletInitImportResponse</code>
- <code title="post /v1/wallets/{wallet_id}/raw_sign">client.wallets.<a href="./src/resources/wallets/wallets.ts">\_rawSign</a>(walletID, { ...params }) -> RawSignResponse</code>
- <code title="post /v1/wallets/{wallet_id}/rpc">client.wallets.<a href="./src/resources/wallets/wallets.ts">\_rpc</a>(walletID, { ...params }) -> WalletRpcResponse</code>
- <code title="post /v1/wallets/import/submit">client.wallets.<a href="./src/resources/wallets/wallets.ts">\_submitImport</a>({ ...params }) -> Wallet</code>
- <code title="post /v1/wallets/{wallet_id}/transfer">client.wallets.<a href="./src/resources/wallets/wallets.ts">\_transfer</a>(walletID, { ...params }) -> TransferActionResponse</code>
- <code title="patch /v1/wallets/{wallet_id}">client.wallets.<a href="./src/resources/wallets/wallets.ts">\_update</a>(walletID, { ...params }) -> Wallet</code>
- <code title="post /v1/wallets/{wallet_id}/archive">client.wallets.<a href="./src/resources/wallets/wallets.ts">archive</a>(walletID) -> Wallet</code>
- <code title="post /v1/wallets/{wallet_id}/entity">client.wallets.<a href="./src/resources/wallets/wallets.ts">assignEntity</a>(walletID, { ...params }) -> WalletEntityAssignmentResponse</code>
- <code title="post /v1/wallets/authenticate">client.wallets.<a href="./src/resources/wallets/wallets.ts">authenticateWithJwt</a>({ ...params }) -> WalletAuthenticateWithJwtResponse</code>
- <code title="post /v1/wallets/batch">client.wallets.<a href="./src/resources/wallets/wallets.ts">createBatch</a>({ ...params }) -> WalletBatchCreateResponse</code>
- <code title="post /v1/wallets_with_recovery">client.wallets.<a href="./src/resources/wallets/wallets.ts">createWalletsWithRecovery</a>({ ...params }) -> WalletCreateWalletsWithRecoveryResponse</code>
- <code title="get /v1/wallets/{wallet_id}">client.wallets.<a href="./src/resources/wallets/wallets.ts">get</a>(walletID, { ...params }) -> Wallet</code>
- <code title="post /v1/wallets/address">client.wallets.<a href="./src/resources/wallets/wallets.ts">getWalletByAddress</a>({ ...params }) -> Wallet</code>

## Actions

Types:

- <code><a href="./src/resources/wallets/actions.ts">AaveVaultDetails</a></code>
- <code><a href="./src/resources/wallets/actions.ts">CustodianTransactionWalletActionStep</a></code>
- <code><a href="./src/resources/wallets/actions.ts">CustodianTransactionWalletActionStepStatus</a></code>
- <code><a href="./src/resources/wallets/actions.ts">EvmTransactionWalletActionStep</a></code>
- <code><a href="./src/resources/wallets/actions.ts">EvmUserOperationEntrypointVersion</a></code>
- <code><a href="./src/resources/wallets/actions.ts">EvmUserOperationWalletActionStep</a></code>
- <code><a href="./src/resources/wallets/actions.ts">EvmWalletActionStepStatus</a></code>
- <code><a href="./src/resources/wallets/actions.ts">EarnAsset</a></code>
- <code><a href="./src/resources/wallets/actions.ts">EarnDepositActionResponse</a></code>
- <code><a href="./src/resources/wallets/actions.ts">EarnDepositRequestBody</a></code>
- <code><a href="./src/resources/wallets/actions.ts">EarnFeeCollectActionResponse</a></code>
- <code><a href="./src/resources/wallets/actions.ts">EarnFeeCollectRequestBody</a></code>
- <code><a href="./src/resources/wallets/actions.ts">EarnIncentiveClaimActionResponse</a></code>
- <code><a href="./src/resources/wallets/actions.ts">EarnIncentiveClaimRequestBody</a></code>
- <code><a href="./src/resources/wallets/actions.ts">EarnIncentiveRewardEntry</a></code>
- <code><a href="./src/resources/wallets/actions.ts">EarnIncentiveRewardsQuery</a></code>
- <code><a href="./src/resources/wallets/actions.ts">EarnIncentiveRewardsResponse</a></code>
- <code><a href="./src/resources/wallets/actions.ts">EarnIncetiveClaimRewardEntry</a></code>
- <code><a href="./src/resources/wallets/actions.ts">EarnPositionApyAllocation</a></code>
- <code><a href="./src/resources/wallets/actions.ts">EarnPositionApyType</a></code>
- <code><a href="./src/resources/wallets/actions.ts">EarnWithdrawActionResponse</a></code>
- <code><a href="./src/resources/wallets/actions.ts">EarnWithdrawRequestBody</a></code>
- <code><a href="./src/resources/wallets/actions.ts">EthereumEarnPositionQuery</a></code>
- <code><a href="./src/resources/wallets/actions.ts">EthereumEarnPositionResponse</a></code>
- <code><a href="./src/resources/wallets/actions.ts">EthereumEarnProvider</a></code>
- <code><a href="./src/resources/wallets/actions.ts">EthereumEarnVaultDetailsResponse</a></code>
- <code><a href="./src/resources/wallets/actions.ts">ExternalTransactionStepProvider</a></code>
- <code><a href="./src/resources/wallets/actions.ts">ExternalTransactionWalletActionStep</a></code>
- <code><a href="./src/resources/wallets/actions.ts">ExternalTransactionWalletActionStepStatus</a></code>
- <code><a href="./src/resources/wallets/actions.ts">FailureReason</a></code>
- <code><a href="./src/resources/wallets/actions.ts">ListWalletActionsQuery</a></code>
- <code><a href="./src/resources/wallets/actions.ts">ListWalletActionsResponse</a></code>
- <code><a href="./src/resources/wallets/actions.ts">MorphoVaultDetails</a></code>
- <code><a href="./src/resources/wallets/actions.ts">PayoutResponse</a></code>
- <code><a href="./src/resources/wallets/actions.ts">SvmTransactionWalletActionStep</a></code>
- <code><a href="./src/resources/wallets/actions.ts">SvmWalletActionStepStatus</a></code>
- <code><a href="./src/resources/wallets/actions.ts">SwapActionResponse</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TvmTransactionWalletActionStep</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TvmWalletActionStepStatus</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TempoVaultDetails</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TempoZoneSettlementWalletActionStep</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TmmfChain</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TmmfCurrency</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TmmfDecimalAmount</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TmmfDepositActionResponse</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TmmfDepositRequestBody</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TmmfFund</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TmmfFundResponse</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TmmfFundTradeTerms</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TmmfFundYield</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TmmfMarketTradeTerms</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TmmfOrderActionResponse</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TmmfOrderFee</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TmmfOrderType</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TmmfPosition</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TmmfPositionResponse</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TmmfProvider</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TmmfProviderWalletStatus</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TmmfRegisterRequestBody</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TmmfRegistrationStatus</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TmmfTradeTerms</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TmmfUserRegistration</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TmmfUserResponse</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TmmfUserWalletResponse</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TmmfWalletResponse</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TmmfWithdrawActionResponse</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TmmfWithdrawRequestBody</a></code>
- <code><a href="./src/resources/wallets/actions.ts">TransferActionResponse</a></code>
- <code><a href="./src/resources/wallets/actions.ts">VedaVaultDetails</a></code>
- <code><a href="./src/resources/wallets/actions.ts">WalletActionInclude</a></code>
- <code><a href="./src/resources/wallets/actions.ts">WalletActionResponse</a></code>
- <code><a href="./src/resources/wallets/actions.ts">WalletActionStatus</a></code>
- <code><a href="./src/resources/wallets/actions.ts">WalletActionStep</a></code>
- <code><a href="./src/resources/wallets/actions.ts">WalletActionStepType</a></code>
- <code><a href="./src/resources/wallets/actions.ts">WalletActionType</a></code>
- <code><a href="./src/resources/wallets/actions.ts">WisdomTreeSettlementDepositAssetAmount</a></code>
- <code><a href="./src/resources/wallets/actions.ts">WisdomTreeSettlementFundAmount</a></code>
- <code><a href="./src/resources/wallets/actions.ts">WisdomTreeSettlementWalletActionStep</a></code>
- <code><a href="./src/resources/wallets/actions.ts">WisdomTreeSettlementWalletActionStepStatus</a></code>
- <code><a href="./src/resources/wallets/actions.ts">WisdomTreeSettlementWithdrawAssetAmount</a></code>

Methods:

- <code title="get /v1/wallets/{wallet_id}/actions/{action_id}">client.wallets.actions.<a href="./src/resources/wallets/actions.ts">get</a>(actionID, { ...params }) -> WalletActionResponse</code>

## Balance

Types:

- <code><a href="./src/resources/wallets/balance.ts">BalanceGetResponse</a></code>

Methods:

- <code title="get /v1/wallets/{wallet_id}/balance">client.wallets.balance.<a href="./src/resources/wallets/balance.ts">get</a>(walletID, { ...params }) -> BalanceGetResponse</code>

## DepositAccounts

### Crypto

Methods:

- <code title="get /v1/wallets/{wallet_id}/deposit_accounts/crypto">client.wallets.depositAccounts.crypto.<a href="./src/resources/wallets/deposit-accounts/crypto/crypto.ts">list</a>(walletID, { ...params }) -> CryptoDepositAddressRoutesCursor</code>
- <code title="post /v1/wallets/{wallet_id}/deposit_accounts/crypto">client.wallets.depositAccounts.crypto.<a href="./src/resources/wallets/deposit-accounts/crypto/crypto.ts">\_create</a>(walletID, { ...params }) -> CreateCryptoDepositAccountResponse</code>
- <code title="get /v1/deposit_accounts/crypto/config">client.wallets.depositAccounts.crypto.<a href="./src/resources/wallets/deposit-accounts/crypto/crypto.ts">getConfig</a>() -> CryptoDepositAccountConfigResponse</code>
- <code title="get /v1/wallets/{wallet_id}/deposit_accounts/crypto/next_order">client.wallets.depositAccounts.crypto.<a href="./src/resources/wallets/deposit-accounts/crypto/crypto.ts">getNextOrder</a>(walletID, { ...params }) -> GetCryptoDepositAccountNextOrderResponse</code>
- <code title="post /v1/deposit_accounts/crypto/quote">client.wallets.depositAccounts.crypto.<a href="./src/resources/wallets/deposit-accounts/crypto/crypto.ts">quote</a>({ ...params }) -> DepositAccountCryptoQuoteResponse</code>
- <code title="get /v1/deposit_accounts/crypto/config/search">client.wallets.depositAccounts.crypto.<a href="./src/resources/wallets/deposit-accounts/crypto/crypto.ts">searchConfig</a>({ ...params }) -> CryptoDepositAccountConfigSearchResponse</code>

#### Orders

Methods:

- <code title="get /v1/wallets/{wallet_id}/deposit_accounts/crypto/orders/{order_id}">client.wallets.depositAccounts.crypto.orders.<a href="./src/resources/wallets/deposit-accounts/crypto/orders.ts">get</a>(orderID, { ...params }) -> GetCryptoDepositAccountOrderResponse</code>

### Fiat

Methods:

- <code title="post /v1/wallets/{wallet_id}/deposit_accounts/fiat">client.wallets.depositAccounts.fiat.<a href="./src/resources/wallets/deposit-accounts/fiat.ts">create</a>(walletID, { ...params }) -> FiatDepositAccountResponse</code>
- <code title="get /v1/wallets/{wallet_id}/deposit_accounts/fiat">client.wallets.depositAccounts.fiat.<a href="./src/resources/wallets/deposit-accounts/fiat.ts">list</a>(walletID, { ...params }) -> ListFiatDepositAccountsResponse</code>
- <code title="get /v1/wallets/{wallet_id}/deposit_accounts/fiat/{deposit_account_id}">client.wallets.depositAccounts.fiat.<a href="./src/resources/wallets/deposit-accounts/fiat.ts">get</a>(depositAccountID, { ...params }) -> FiatDepositAccountResponse</code>

## Earn

### Ethereum

Methods:

- <code title="post /v1/wallets/{wallet_id}/earn/ethereum/deposit">client.wallets.earn.ethereum.<a href="./src/resources/wallets/earn/ethereum/ethereum.ts">\_deposit</a>(walletID, { ...params }) -> EarnDepositActionResponse</code>
- <code title="post /v1/wallets/{wallet_id}/earn/ethereum/withdraw">client.wallets.earn.ethereum.<a href="./src/resources/wallets/earn/ethereum/ethereum.ts">\_withdraw</a>(walletID, { ...params }) -> EarnWithdrawActionResponse</code>
- <code title="get /v1/earn/ethereum/vaults/{vault_id}">client.wallets.earn.ethereum.<a href="./src/resources/wallets/earn/ethereum/ethereum.ts">vaultDetails</a>(vaultID) -> EthereumEarnVaultDetailsResponse</code>
- <code title="get /v1/wallets/{wallet_id}/earn/ethereum/vaults">client.wallets.earn.ethereum.<a href="./src/resources/wallets/earn/ethereum/ethereum.ts">vaultPosition</a>(walletID, { ...params }) -> EthereumEarnPositionResponse</code>

#### Incentive

Methods:

- <code title="get /v1/wallets/{wallet_id}/earn/ethereum/incentive/claim">client.wallets.earn.ethereum.incentive.<a href="./src/resources/wallets/earn/ethereum/incentive.ts">list</a>(walletID, { ...params }) -> EarnIncentiveRewardsResponse</code>
- <code title="post /v1/wallets/{wallet_id}/earn/ethereum/incentive/claim">client.wallets.earn.ethereum.incentive.<a href="./src/resources/wallets/earn/ethereum/incentive.ts">\_claim</a>(walletID, { ...params }) -> EarnIncentiveClaimActionResponse</code>

### Tmmf

Methods:

- <code title="post /v1/wallets/{wallet_id}/earn/tmmf/deposit">client.wallets.earn.tmmf.<a href="./src/resources/wallets/earn/tmmf.ts">\_deposit</a>(walletID, { ...params }) -> TmmfDepositActionResponse</code>
- <code title="post /v1/wallets/{wallet_id}/earn/tmmf/withdraw">client.wallets.earn.tmmf.<a href="./src/resources/wallets/earn/tmmf.ts">\_withdraw</a>(walletID, { ...params }) -> TmmfWithdrawActionResponse</code>
- <code title="get /v1/earn/tmmf/funds/{fund}">client.wallets.earn.tmmf.<a href="./src/resources/wallets/earn/tmmf.ts">fundDetails</a>(fund, { ...params }) -> TmmfFundResponse</code>
- <code title="get /v1/wallets/{wallet_id}/earn/tmmf/positions">client.wallets.earn.tmmf.<a href="./src/resources/wallets/earn/tmmf.ts">listPositions</a>(walletID, { ...params }) -> TmmfPositionResponse</code>
- <code title="post /v1/wallets/{wallet_id}/earn/tmmf/register">client.wallets.earn.tmmf.<a href="./src/resources/wallets/earn/tmmf.ts">register</a>(walletID, { ...params }) -> TmmfWalletResponse</code>

## Payout

### Fiat

Methods:

- <code title="post /v1/wallets/{wallet_id}/payout/fiat">client.wallets.payout.fiat.<a href="./src/resources/wallets/payout/fiat.ts">\_create</a>(walletID, { ...params }) -> PayoutResponse</code>

## Swap

Methods:

- <code title="post /v1/wallets/{wallet_id}/swap">client.wallets.swap.<a href="./src/resources/wallets/swap.ts">execute</a>(walletID, { ...params }) -> SwapActionResponse</code>
- <code title="post /v1/wallets/{wallet_id}/swap/quote">client.wallets.swap.<a href="./src/resources/wallets/swap.ts">quote</a>(walletID, { ...params }) -> SwapQuoteResponse</code>

## Transactions

Types:

- <code><a href="./src/resources/wallets/transactions.ts">TransactionGetResponse</a></code>

Methods:

- <code title="get /v1/wallets/{wallet_id}/transactions">client.wallets.transactions.<a href="./src/resources/wallets/transactions.ts">get</a>(walletID, { ...params }) -> TransactionGetResponse</code>

# Webhooks

Types:

- <code><a href="./src/resources/webhooks.ts">BlockInfo</a></code>
- <code><a href="./src/resources/webhooks.ts">BridgeCryptoDepositMetadata</a></code>
- <code><a href="./src/resources/webhooks.ts">BridgeCryptoTransferMetadata</a></code>
- <code><a href="./src/resources/webhooks.ts">BridgeFiatDepositMetadata</a></code>
- <code><a href="./src/resources/webhooks.ts">BridgeFiatTransferMetadata</a></code>
- <code><a href="./src/resources/webhooks.ts">BridgeMetadata</a></code>
- <code><a href="./src/resources/webhooks.ts">BridgeRefundMetadata</a></code>
- <code><a href="./src/resources/webhooks.ts">BridgeStaticMemoDepositMetadata</a></code>
- <code><a href="./src/resources/webhooks.ts">BridgeTransferRefundMetadata</a></code>
- <code><a href="./src/resources/webhooks.ts">DepositCompletedData</a></code>
- <code><a href="./src/resources/webhooks.ts">DepositCompletedDestination</a></code>
- <code><a href="./src/resources/webhooks.ts">DepositFailedData</a></code>
- <code><a href="./src/resources/webhooks.ts">DepositMetadata</a></code>
- <code><a href="./src/resources/webhooks.ts">DepositStartedData</a></code>
- <code><a href="./src/resources/webhooks.ts">DepositStartedDestination</a></code>
- <code><a href="./src/resources/webhooks.ts">DepositStartedSource</a></code>
- <code><a href="./src/resources/webhooks.ts">FiatDepositCurrency</a></code>
- <code><a href="./src/resources/webhooks.ts">FundsDepositedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">FundsWithdrawnWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">IntentAuthorizedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">IntentCreatedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">IntentExecutedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">IntentFailedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">IntentRejectedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">KrakenEmbedCustomOrderCancelledWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">KrakenEmbedCustomOrderExecutedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">KrakenEmbedCustomOrderExecutionFailedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">KrakenEmbedQuoteCancelledWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">KrakenEmbedQuoteExecutedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">KrakenEmbedQuoteExecutionFailedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">KrakenEmbedUserClosedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">KrakenEmbedUserDisabledWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">KrakenEmbedUserVerifiedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">MfaDisabledWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">MfaEnabledWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">OrganizationKYBUpdatedData</a></code>
- <code><a href="./src/resources/webhooks.ts">OrganizationKYBUpdatedKYBData</a></code>
- <code><a href="./src/resources/webhooks.ts">OrganizationKYBUpdatedTosData</a></code>
- <code><a href="./src/resources/webhooks.ts">PrivateKeyExportWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">RefundDetails</a></code>
- <code><a href="./src/resources/webhooks.ts">RefundMetadata</a></code>
- <code><a href="./src/resources/webhooks.ts">RelayRefundDetails</a></code>
- <code><a href="./src/resources/webhooks.ts">SeedPhraseExportWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">TmmfWalletUpdatedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">TransactionBroadcastedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">TransactionConfirmedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">TransactionExecutionRevertedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">TransactionFailedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">TransactionProviderErrorWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">TransactionReplacedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">TransactionStillPendingWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">UsageAtaDepositRecordedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">UsageGasSponsorshipRecordedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">UsageSourceType</a></code>
- <code><a href="./src/resources/webhooks.ts">UsageSwapProviderFeeRecordedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">UserAuthenticatedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">UserCreatedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">UserDeletedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">UserKYCUpdatedData</a></code>
- <code><a href="./src/resources/webhooks.ts">UserKYCUpdatedKYCData</a></code>
- <code><a href="./src/resources/webhooks.ts">UserKYCUpdatedTosData</a></code>
- <code><a href="./src/resources/webhooks.ts">UserLinkedAccountWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">UserOperationCompletedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">UserReference</a></code>
- <code><a href="./src/resources/webhooks.ts">UserTransferredAccountWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">UserUnlinkedAccountWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">UserUpdatedAccountWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">UserWalletCreatedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionEarnDepositCreatedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionEarnDepositFailedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionEarnDepositRejectedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionEarnDepositSucceededWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionEarnFeeCollectCreatedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionEarnFeeCollectFailedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionEarnFeeCollectRejectedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionEarnFeeCollectSucceededWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionEarnIncentiveClaimCreatedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionEarnIncentiveClaimFailedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionEarnIncentiveClaimRejectedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionEarnIncentiveClaimSucceededWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionEarnWithdrawCreatedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionEarnWithdrawFailedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionEarnWithdrawRejectedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionEarnWithdrawSucceededWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionPayoutCreatedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionPayoutFailedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionPayoutRejectedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionPayoutSucceededWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionSwapCreatedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionSwapFailedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionSwapRejectedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionSwapSucceededWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionTmmfDepositCreatedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionTmmfDepositFailedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionTmmfDepositRejectedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionTmmfDepositSucceededWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionTmmfWithdrawCreatedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionTmmfWithdrawFailedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionTmmfWithdrawRejectedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionTmmfWithdrawSucceededWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionTransferCreatedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionTransferFailedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionTransferRejectedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletActionTransferSucceededWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletArchivedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletAutomationSubmittedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletFundsAsset</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletFundsBtknAsset</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletFundsErc20Asset</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletFundsNativeTokenAsset</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletFundsSacAsset</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletFundsSplAsset</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletFundsTrc20Asset</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletRecoveredWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletRecoverySetupMethod</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletRecoverySetupWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletRestoredWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">WebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">YieldClaimConfirmedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">YieldClaimReward</a></code>
- <code><a href="./src/resources/webhooks.ts">YieldDepositConfirmedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">YieldWithdrawConfirmedWebhookPayload</a></code>
- <code><a href="./src/resources/webhooks.ts">OrganizationKYBUpdatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">UserKYCUpdatedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletDepositAccountDepositCompletedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletDepositAccountDepositFailedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">WalletDepositAccountDepositStartedWebhookEvent</a></code>
- <code><a href="./src/resources/webhooks.ts">UnsafeUnwrapWebhookEvent</a></code>

Methods:

- <code>client.webhooks.<a href="./src/resources/webhooks.ts">unsafeUnwrap</a>(body) -> void</code>

# Accounts

Types:

- <code><a href="./src/resources/accounts.ts">AccountBalanceParams</a></code>
- <code><a href="./src/resources/accounts.ts">AccountBalanceResponse</a></code>
- <code><a href="./src/resources/accounts.ts">AccountDisplayName</a></code>
- <code><a href="./src/resources/accounts.ts">AccountResponse</a></code>
- <code><a href="./src/resources/accounts.ts">AccountWallet</a></code>
- <code><a href="./src/resources/accounts.ts">AccountWalletChainType</a></code>
- <code><a href="./src/resources/accounts.ts">AccountWalletConfigurationItem</a></code>
- <code><a href="./src/resources/accounts.ts">AccountWalletIDs</a></code>
- <code><a href="./src/resources/accounts.ts">AccountWalletsConfiguration</a></code>
- <code><a href="./src/resources/accounts.ts">AccountsDashboardListResponse</a></code>
- <code><a href="./src/resources/accounts.ts">AccountsListResponse</a></code>
- <code><a href="./src/resources/accounts.ts">AssetAccountWithBalance</a></code>
- <code><a href="./src/resources/accounts.ts">BalanceAsset</a></code>
- <code><a href="./src/resources/accounts.ts">BalanceAssetByChain</a></code>
- <code><a href="./src/resources/accounts.ts">BalanceResponse</a></code>
- <code><a href="./src/resources/accounts.ts">ChainTestnetMode</a></code>
- <code><a href="./src/resources/accounts.ts">CreateAccountFromWalletIDsInput</a></code>
- <code><a href="./src/resources/accounts.ts">CreateAccountFromWalletsConfigurationInput</a></code>
- <code><a href="./src/resources/accounts.ts">CreateAccountInput</a></code>
- <code><a href="./src/resources/accounts.ts">UpdateAccountFromWalletIDsInput</a></code>
- <code><a href="./src/resources/accounts.ts">UpdateAccountFromWalletsConfigurationInput</a></code>
- <code><a href="./src/resources/accounts.ts">UpdateAccountInput</a></code>

# Aggregations

Types:

- <code><a href="./src/resources/aggregations.ts">Aggregation</a></code>
- <code><a href="./src/resources/aggregations.ts">AggregationGroupBy</a></code>
- <code><a href="./src/resources/aggregations.ts">AggregationInput</a></code>
- <code><a href="./src/resources/aggregations.ts">AggregationMethod</a></code>
- <code><a href="./src/resources/aggregations.ts">AggregationMetric</a></code>
- <code><a href="./src/resources/aggregations.ts">AggregationWindow</a></code>
- <code><a href="./src/resources/aggregations.ts">RollingAggregationWindow</a></code>

# EmbeddedWallets

Types:

- <code><a href="./src/resources/embedded-wallets.ts">AlchemyPaymasterContext</a></code>
- <code><a href="./src/resources/embedded-wallets.ts">EmbeddedWalletCreationInput</a></code>
- <code><a href="./src/resources/embedded-wallets.ts">ICloudClientType</a></code>
- <code><a href="./src/resources/embedded-wallets.ts">OAuthAuthenticateRecoveryResponse</a></code>
- <code><a href="./src/resources/embedded-wallets.ts">OAuthCallbackICloudExpoInput</a></code>
- <code><a href="./src/resources/embedded-wallets.ts">OAuthInitICloudRecoveryInput</a></code>
- <code><a href="./src/resources/embedded-wallets.ts">OAuthInitRecoveryInput</a></code>
- <code><a href="./src/resources/embedded-wallets.ts">RecoveryConfigurationICloudInput</a></code>
- <code><a href="./src/resources/embedded-wallets.ts">RecoveryConfigurationICloudResponse</a></code>
- <code><a href="./src/resources/embedded-wallets.ts">RecoveryKeyMaterialInput</a></code>
- <code><a href="./src/resources/embedded-wallets.ts">RecoveryKeyMaterialResponse</a></code>
- <code><a href="./src/resources/embedded-wallets.ts">RecoveryType</a></code>
- <code><a href="./src/resources/embedded-wallets.ts">SmartWalletConfiguration</a></code>
- <code><a href="./src/resources/embedded-wallets.ts">SmartWalletConfigurationDisabled</a></code>
- <code><a href="./src/resources/embedded-wallets.ts">SmartWalletConfigurationEnabled</a></code>
- <code><a href="./src/resources/embedded-wallets.ts">SmartWalletConfigurationInput</a></code>
- <code><a href="./src/resources/embedded-wallets.ts">SmartWalletConfigurationInputEnabled</a></code>
- <code><a href="./src/resources/embedded-wallets.ts">SmartWalletNetworkConfiguration</a></code>
- <code><a href="./src/resources/embedded-wallets.ts">SmartWalletNetworkConfigurationInput</a></code>
- <code><a href="./src/resources/embedded-wallets.ts">SmartWalletType</a></code>
- <code><a href="./src/resources/embedded-wallets.ts">WalletCreationAdditionalSignerItem</a></code>
- <code><a href="./src/resources/embedded-wallets.ts">WalletCreationInput</a></code>

# Analytics

Types:

- <code><a href="./src/resources/analytics.ts">AnalyticsEventInput</a></code>

# ClientAuth

Types:

- <code><a href="./src/resources/client-auth.ts">AuthenticateJwtInput</a></code>
- <code><a href="./src/resources/client-auth.ts">AuthenticateMode</a></code>
- <code><a href="./src/resources/client-auth.ts">AuthenticateModeOption</a></code>
- <code><a href="./src/resources/client-auth.ts">AuthenticateSiweInput</a></code>
- <code><a href="./src/resources/client-auth.ts">AuthenticateSiwsInput</a></code>
- <code><a href="./src/resources/client-auth.ts">BridgeBrlFiatVirtualAccountDepositInstructions</a></code>
- <code><a href="./src/resources/client-auth.ts">BridgeDestinationAsset</a></code>
- <code><a href="./src/resources/client-auth.ts">BridgeEurFiatVirtualAccountDepositInstructions</a></code>
- <code><a href="./src/resources/client-auth.ts">BridgeFiatVirtualAccountDepositInstructions</a></code>
- <code><a href="./src/resources/client-auth.ts">BridgeFiatVirtualAccountDestination</a></code>
- <code><a href="./src/resources/client-auth.ts">BridgeFiatVirtualAccountRequest</a></code>
- <code><a href="./src/resources/client-auth.ts">BridgeFiatVirtualAccountResponse</a></code>
- <code><a href="./src/resources/client-auth.ts">BridgeFiatVirtualAccountSource</a></code>
- <code><a href="./src/resources/client-auth.ts">BridgeGbpFiatVirtualAccountDepositInstructions</a></code>
- <code><a href="./src/resources/client-auth.ts">BridgeMxnFiatVirtualAccountDepositInstructions</a></code>
- <code><a href="./src/resources/client-auth.ts">BridgeOnrampProvider</a></code>
- <code><a href="./src/resources/client-auth.ts">BridgeSandboxFiatVirtualAccountRequest</a></code>
- <code><a href="./src/resources/client-auth.ts">BridgeSandboxFiatVirtualAccountResponse</a></code>
- <code><a href="./src/resources/client-auth.ts">BridgeSourceAsset</a></code>
- <code><a href="./src/resources/client-auth.ts">BridgeUsdFiatVirtualAccountDepositInstructions</a></code>
- <code><a href="./src/resources/client-auth.ts">BridgeUsdFiatVirtualAccountDepositPaymentRail</a></code>
- <code><a href="./src/resources/client-auth.ts">CustomJwtAuthenticateRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">CustomJwtLinkRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">CustomOAuthProviderID</a></code>
- <code><a href="./src/resources/client-auth.ts">DeviceVerifyAction</a></code>
- <code><a href="./src/resources/client-auth.ts">DeviceVerifyRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">DeviceVerifyResponse</a></code>
- <code><a href="./src/resources/client-auth.ts">ExternalOAuthProviderID</a></code>
- <code><a href="./src/resources/client-auth.ts">FarcasterAuthenticateInput</a></code>
- <code><a href="./src/resources/client-auth.ts">FarcasterAuthenticateRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">FarcasterConnectInitResponse</a></code>
- <code><a href="./src/resources/client-auth.ts">FarcasterConnectInitResponseBody</a></code>
- <code><a href="./src/resources/client-auth.ts">FarcasterConnectStatusCompletedResponse</a></code>
- <code><a href="./src/resources/client-auth.ts">FarcasterConnectStatusCompletedResponseBody</a></code>
- <code><a href="./src/resources/client-auth.ts">FarcasterConnectStatusPendingResponse</a></code>
- <code><a href="./src/resources/client-auth.ts">FarcasterConnectStatusPendingResponseBody</a></code>
- <code><a href="./src/resources/client-auth.ts">FarcasterInitInput</a></code>
- <code><a href="./src/resources/client-auth.ts">FarcasterInitRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">FarcasterLinkInput</a></code>
- <code><a href="./src/resources/client-auth.ts">FarcasterLinkRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">FarcasterSignerApproved</a></code>
- <code><a href="./src/resources/client-auth.ts">FarcasterSignerInitPendingApproval</a></code>
- <code><a href="./src/resources/client-auth.ts">FarcasterSignerInitRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">FarcasterSignerInitResponseBody</a></code>
- <code><a href="./src/resources/client-auth.ts">FarcasterSignerRevoked</a></code>
- <code><a href="./src/resources/client-auth.ts">FarcasterSignerStatusPendingApproval</a></code>
- <code><a href="./src/resources/client-auth.ts">FarcasterSignerStatusResponseBody</a></code>
- <code><a href="./src/resources/client-auth.ts">FarcasterUnlinkInput</a></code>
- <code><a href="./src/resources/client-auth.ts">FarcasterUnlinkRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">FarcasterV2AuthenticateInput</a></code>
- <code><a href="./src/resources/client-auth.ts">FarcasterV2AuthenticateRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">FarcasterV2InitInput</a></code>
- <code><a href="./src/resources/client-auth.ts">FarcasterV2InitRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">FarcasterV2InitResponse</a></code>
- <code><a href="./src/resources/client-auth.ts">FarcasterV2InitResponseBody</a></code>
- <code><a href="./src/resources/client-auth.ts">FiatVirtualAccountRequest</a></code>
- <code><a href="./src/resources/client-auth.ts">FiatVirtualAccountResponse</a></code>
- <code><a href="./src/resources/client-auth.ts">GuestAuthenticateRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">LinkJwtInput</a></code>
- <code><a href="./src/resources/client-auth.ts">MfaEmailEnrollRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">MfaEmailInitEnrollInput</a></code>
- <code><a href="./src/resources/client-auth.ts">MfaEmailInitRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">MfaEmailInitVerifyInput</a></code>
- <code><a href="./src/resources/client-auth.ts">MfaEmailVerifyRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">MfaEnrollResponseBody</a></code>
- <code><a href="./src/resources/client-auth.ts">MfaPasskeyEnrollmentRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">MfaPasskeyInitRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">MfaPasskeyInitResponseBody</a></code>
- <code><a href="./src/resources/client-auth.ts">MfaPasskeyVerifyRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">MfaSMSEnrollRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">MfaSMSInitEnrollInput</a></code>
- <code><a href="./src/resources/client-auth.ts">MfaSMSInitRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">MfaSMSInitVerifyInput</a></code>
- <code><a href="./src/resources/client-auth.ts">MfaSMSVerifyRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">MfaTotpInitResponseBody</a></code>
- <code><a href="./src/resources/client-auth.ts">MfaTotpInput</a></code>
- <code><a href="./src/resources/client-auth.ts">MfaVerifyResponseBody</a></code>
- <code><a href="./src/resources/client-auth.ts">OAuthAuthenticateRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">OAuthAuthorizationCodeRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">OAuthCodeType</a></code>
- <code><a href="./src/resources/client-auth.ts">OAuthInitRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">OAuthInitResponseBody</a></code>
- <code><a href="./src/resources/client-auth.ts">OAuthLinkRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">OAuthLinkResponseBody</a></code>
- <code><a href="./src/resources/client-auth.ts">OAuthProviderID</a></code>
- <code><a href="./src/resources/client-auth.ts">OAuthTokenAuthorizationCodeRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">OAuthTokenDeviceCodePendingError</a></code>
- <code><a href="./src/resources/client-auth.ts">OAuthTokenDeviceCodePendingErrorCode</a></code>
- <code><a href="./src/resources/client-auth.ts">OAuthTokenDeviceCodeRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">OAuthTokenGrantType</a></code>
- <code><a href="./src/resources/client-auth.ts">OAuthTokenRefreshTokenRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">OAuthTokenRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">OAuthTokenSuccessResponse</a></code>
- <code><a href="./src/resources/client-auth.ts">OAuthTransferNativeSDKRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">OAuthTransferRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">OAuthTransferUserInfo</a></code>
- <code><a href="./src/resources/client-auth.ts">OAuthTransferUserInfoMeta</a></code>
- <code><a href="./src/resources/client-auth.ts">OAuthTransferWebSDKRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">OAuthUnlinkRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">OAuthVerifyRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">OAuthVerifyResponseBody</a></code>
- <code><a href="./src/resources/client-auth.ts">OnrampProvider</a></code>
- <code><a href="./src/resources/client-auth.ts">OptionalRefreshTokenInput</a></code>
- <code><a href="./src/resources/client-auth.ts">PasskeyAssertionResponse</a></code>
- <code><a href="./src/resources/client-auth.ts">PasskeyAttestationResponse</a></code>
- <code><a href="./src/resources/client-auth.ts">PasskeyAuthenticateInput</a></code>
- <code><a href="./src/resources/client-auth.ts">PasskeyAuthenticatorEnrollmentOptions</a></code>
- <code><a href="./src/resources/client-auth.ts">PasskeyAuthenticatorEnrollmentResponse</a></code>
- <code><a href="./src/resources/client-auth.ts">PasskeyAuthenticatorSelection</a></code>
- <code><a href="./src/resources/client-auth.ts">PasskeyAuthenticatorVerifyOptions</a></code>
- <code><a href="./src/resources/client-auth.ts">PasskeyAuthenticatorVerifyResponse</a></code>
- <code><a href="./src/resources/client-auth.ts">PasskeyClientExtensionResults</a></code>
- <code><a href="./src/resources/client-auth.ts">PasskeyCredPropsResult</a></code>
- <code><a href="./src/resources/client-auth.ts">PasskeyCredentialDescriptor</a></code>
- <code><a href="./src/resources/client-auth.ts">PasskeyEnrollmentExtensions</a></code>
- <code><a href="./src/resources/client-auth.ts">PasskeyInitInput</a></code>
- <code><a href="./src/resources/client-auth.ts">PasskeyLinkInput</a></code>
- <code><a href="./src/resources/client-auth.ts">PasskeyPubKeyCredParam</a></code>
- <code><a href="./src/resources/client-auth.ts">PasskeyRegisterInput</a></code>
- <code><a href="./src/resources/client-auth.ts">PasskeyRelyingParty</a></code>
- <code><a href="./src/resources/client-auth.ts">PasskeyUser</a></code>
- <code><a href="./src/resources/client-auth.ts">PasskeyVerifyExtensions</a></code>
- <code><a href="./src/resources/client-auth.ts">PasswordlessAuthenticateRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">PasswordlessInitRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">PasswordlessLinkRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">PasswordlessSMSAuthenticateRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">PasswordlessSMSInitRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">PasswordlessSMSLinkRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">PasswordlessSMSTransferRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">PasswordlessSMSUnlinkRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">PasswordlessSMSUpdateRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">PasswordlessTransferRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">PasswordlessUnlinkRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">PasswordlessUpdateRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">PrivyOAuthProviderID</a></code>
- <code><a href="./src/resources/client-auth.ts">ResponsePasskeyInitAuthenticate</a></code>
- <code><a href="./src/resources/client-auth.ts">ResponsePasskeyInitLink</a></code>
- <code><a href="./src/resources/client-auth.ts">ResponsePasskeyInitRegister</a></code>
- <code><a href="./src/resources/client-auth.ts">SiweAddressInput</a></code>
- <code><a href="./src/resources/client-auth.ts">SiweAuthenticateRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">SiweInitInput</a></code>
- <code><a href="./src/resources/client-auth.ts">SiweInitRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">SiweInitResponseBody</a></code>
- <code><a href="./src/resources/client-auth.ts">SiweInput</a></code>
- <code><a href="./src/resources/client-auth.ts">SiweLinkRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">SiweLinkSmartWalletRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">SiweNonce</a></code>
- <code><a href="./src/resources/client-auth.ts">SiweUnlinkRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">SiwsAddressInput</a></code>
- <code><a href="./src/resources/client-auth.ts">SiwsAuthenticateRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">SiwsInitInput</a></code>
- <code><a href="./src/resources/client-auth.ts">SiwsInitRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">SiwsInitResponseBody</a></code>
- <code><a href="./src/resources/client-auth.ts">SiwsInput</a></code>
- <code><a href="./src/resources/client-auth.ts">SiwsLinkRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">SiwsMessageType</a></code>
- <code><a href="./src/resources/client-auth.ts">SiwsNonce</a></code>
- <code><a href="./src/resources/client-auth.ts">SiwsUnlinkRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">SmartWalletSiweInput</a></code>
- <code><a href="./src/resources/client-auth.ts">TelegramAuthResult</a></code>
- <code><a href="./src/resources/client-auth.ts">TelegramAuthenticateInput</a></code>
- <code><a href="./src/resources/client-auth.ts">TelegramAuthenticateRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">TelegramLinkRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">TelegramUnlinkInput</a></code>
- <code><a href="./src/resources/client-auth.ts">TelegramUnlinkRequestBody</a></code>
- <code><a href="./src/resources/client-auth.ts">TelegramWebAppData</a></code>
- <code><a href="./src/resources/client-auth.ts">TransferFarcasterInput</a></code>
- <code><a href="./src/resources/client-auth.ts">TransferSiweInput</a></code>
- <code><a href="./src/resources/client-auth.ts">TransferSiwsInput</a></code>
- <code><a href="./src/resources/client-auth.ts">TransferTelegramInput</a></code>
- <code><a href="./src/resources/client-auth.ts">UnlinkPasskeyInput</a></code>

# Shared

Types:

- <code><a href="./src/resources/shared.ts">BitcoinAddress</a></code>
- <code><a href="./src/resources/shared.ts">BitcoinCaip2</a></code>
- <code><a href="./src/resources/shared.ts">Bps</a></code>
- <code><a href="./src/resources/shared.ts">CurrencyAmount</a></code>
- <code><a href="./src/resources/shared.ts">IntegrationEnvironment</a></code>
- <code><a href="./src/resources/shared.ts">EvmAddress</a></code>
- <code><a href="./src/resources/shared.ts">EvmCaip2</a></code>
- <code><a href="./src/resources/shared.ts">EvmChecksumAddress</a></code>
- <code><a href="./src/resources/shared.ts">HyperliquidTokenAddress</a></code>
- <code><a href="./src/resources/shared.ts">KeyQuorumID</a></code>
- <code><a href="./src/resources/shared.ts">OrchestrationProvider</a></code>
- <code><a href="./src/resources/shared.ts">OwnerIDInput</a></code>
- <code><a href="./src/resources/shared.ts">OwnerInput</a></code>
- <code><a href="./src/resources/shared.ts">OwnerInputPublicKey</a></code>
- <code><a href="./src/resources/shared.ts">OwnerInputUser</a></code>
- <code><a href="./src/resources/shared.ts">P256PublicKey</a></code>
- <code><a href="./src/resources/shared.ts">PolicyID</a></code>
- <code><a href="./src/resources/shared.ts">SolanaAddress</a></code>
- <code><a href="./src/resources/shared.ts">SolanaCaip2</a></code>
- <code><a href="./src/resources/shared.ts">StellarAddress</a></code>
- <code><a href="./src/resources/shared.ts">SuccessResponse</a></code>
- <code><a href="./src/resources/shared.ts">TokenIdentifier</a></code>
- <code><a href="./src/resources/shared.ts">TronAddress</a></code>
- <code><a href="./src/resources/shared.ts">TronCaip2</a></code>
- <code><a href="./src/resources/shared.ts">TronHexAddress</a></code>

# Fiat

Types:

- <code><a href="./src/resources/fiat.ts">BridgeCreateExternalFiatAccountRequestBody</a></code>
- <code><a href="./src/resources/fiat.ts">BridgeCreateFiatDepositAccountRequestBody</a></code>
- <code><a href="./src/resources/fiat.ts">BridgeExternalFiatAccount</a></code>
- <code><a href="./src/resources/fiat.ts">BridgeFiatDepositAccount</a></code>
- <code><a href="./src/resources/fiat.ts">BridgeOrganizationExternalFiatAccount</a></code>
- <code><a href="./src/resources/fiat.ts">CreateExternalFiatAccountRequestBody</a></code>
- <code><a href="./src/resources/fiat.ts">CreateFiatDepositAccountRequestBody</a></code>
- <code><a href="./src/resources/fiat.ts">CreateFiatDepositAccountSource</a></code>
- <code><a href="./src/resources/fiat.ts">CreatePayoutRequestBody</a></code>
- <code><a href="./src/resources/fiat.ts">DepositTravelRule</a></code>
- <code><a href="./src/resources/fiat.ts">DeveloperFeePercent</a></code>
- <code><a href="./src/resources/fiat.ts">ExternalFiatAccount</a></code>
- <code><a href="./src/resources/fiat.ts">ExternalFiatAccountAddress</a></code>
- <code><a href="./src/resources/fiat.ts">ExternalFiatAccountBusinessOwner</a></code>
- <code><a href="./src/resources/fiat.ts">ExternalFiatAccountClabeData</a></code>
- <code><a href="./src/resources/fiat.ts">ExternalFiatAccountData</a></code>
- <code><a href="./src/resources/fiat.ts">ExternalFiatAccountGBData</a></code>
- <code><a href="./src/resources/fiat.ts">ExternalFiatAccountIbanData</a></code>
- <code><a href="./src/resources/fiat.ts">ExternalFiatAccountIndividualOwner</a></code>
- <code><a href="./src/resources/fiat.ts">ExternalFiatAccountOwner</a></code>
- <code><a href="./src/resources/fiat.ts">ExternalFiatAccountPaymentRails</a></code>
- <code><a href="./src/resources/fiat.ts">ExternalFiatAccountPixData</a></code>
- <code><a href="./src/resources/fiat.ts">ExternalFiatAccountResponse</a></code>
- <code><a href="./src/resources/fiat.ts">ExternalFiatAccountSwiftCategory</a></code>
- <code><a href="./src/resources/fiat.ts">ExternalFiatAccountSwiftData</a></code>
- <code><a href="./src/resources/fiat.ts">ExternalFiatAccountSwiftPurposeOfFunds</a></code>
- <code><a href="./src/resources/fiat.ts">ExternalFiatAccountUsData</a></code>
- <code><a href="./src/resources/fiat.ts">FiatCurrency</a></code>
- <code><a href="./src/resources/fiat.ts">FiatDepositAccount</a></code>
- <code><a href="./src/resources/fiat.ts">FiatDepositAccountDestination</a></code>
- <code><a href="./src/resources/fiat.ts">FiatDepositAccountResponse</a></code>
- <code><a href="./src/resources/fiat.ts">FiatDepositAccountSource</a></code>
- <code><a href="./src/resources/fiat.ts">FiatDepositAccountStatus</a></code>
- <code><a href="./src/resources/fiat.ts">FiatDepositInstructions</a></code>
- <code><a href="./src/resources/fiat.ts">FiatPaymentRail</a></code>
- <code><a href="./src/resources/fiat.ts">KYBAccountPurpose</a></code>
- <code><a href="./src/resources/fiat.ts">KYBAssociatedPerson</a></code>
- <code><a href="./src/resources/fiat.ts">KYBBusinessDocument</a></code>
- <code><a href="./src/resources/fiat.ts">KYBBusinessType</a></code>
- <code><a href="./src/resources/fiat.ts">KYBDocumentPurpose</a></code>
- <code><a href="./src/resources/fiat.ts">KYBEstimatedAnnualRevenue</a></code>
- <code><a href="./src/resources/fiat.ts">KYBHighRiskActivity</a></code>
- <code><a href="./src/resources/fiat.ts">KYBIndividualDocument</a></code>
- <code><a href="./src/resources/fiat.ts">KYBIndividualDocumentPurpose</a></code>
- <code><a href="./src/resources/fiat.ts">KYBLinksRequestBody</a></code>
- <code><a href="./src/resources/fiat.ts">KYBPlaceOfBirth</a></code>
- <code><a href="./src/resources/fiat.ts">KYBPubliclyTradedListing</a></code>
- <code><a href="./src/resources/fiat.ts">KYBRegulatedActivity</a></code>
- <code><a href="./src/resources/fiat.ts">KYBSourceOfFunds</a></code>
- <code><a href="./src/resources/fiat.ts">KYBStatusListResponse</a></code>
- <code><a href="./src/resources/fiat.ts">KYBStatusResponse</a></code>
- <code><a href="./src/resources/fiat.ts">KYBSubmitData</a></code>
- <code><a href="./src/resources/fiat.ts">KYBSubmitRequestBody</a></code>
- <code><a href="./src/resources/fiat.ts">KYBTosRequestBody</a></code>
- <code><a href="./src/resources/fiat.ts">KYCLinkCollect</a></code>
- <code><a href="./src/resources/fiat.ts">KYCLinksRequestBody</a></code>
- <code><a href="./src/resources/fiat.ts">KYCStatusListResponse</a></code>
- <code><a href="./src/resources/fiat.ts">KYCStatusResponse</a></code>
- <code><a href="./src/resources/fiat.ts">KYCSubmitData</a></code>
- <code><a href="./src/resources/fiat.ts">KYCSubmitRequestBody</a></code>
- <code><a href="./src/resources/fiat.ts">KyxCapabilities</a></code>
- <code><a href="./src/resources/fiat.ts">KyxCapabilityStatus</a></code>
- <code><a href="./src/resources/fiat.ts">KyxEndorsement</a></code>
- <code><a href="./src/resources/fiat.ts">KyxEndorsementName</a></code>
- <code><a href="./src/resources/fiat.ts">KyxEndorsementStatus</a></code>
- <code><a href="./src/resources/fiat.ts">KyxEnvironment</a></code>
- <code><a href="./src/resources/fiat.ts">KyxProvider</a></code>
- <code><a href="./src/resources/fiat.ts">KyxProviderStatus</a></code>
- <code><a href="./src/resources/fiat.ts">KyxScreen</a></code>
- <code><a href="./src/resources/fiat.ts">KyxScreenResult</a></code>
- <code><a href="./src/resources/fiat.ts">KyxTosRequestBody</a></code>
- <code><a href="./src/resources/fiat.ts">KyxTosResponse</a></code>
- <code><a href="./src/resources/fiat.ts">KyxTosStatus</a></code>
- <code><a href="./src/resources/fiat.ts">KyxTosStatusDetail</a></code>
- <code><a href="./src/resources/fiat.ts">KyxVerificationStatus</a></code>
- <code><a href="./src/resources/fiat.ts">KyxVerificationStatusDetail</a></code>
- <code><a href="./src/resources/fiat.ts">ListExternalFiatAccountsResponse</a></code>
- <code><a href="./src/resources/fiat.ts">ListFiatDepositAccountsResponse</a></code>
- <code><a href="./src/resources/fiat.ts">ListOrganizationExternalFiatAccountsResponse</a></code>
- <code><a href="./src/resources/fiat.ts">OfframpDepositInstructions</a></code>
- <code><a href="./src/resources/fiat.ts">OfframpResponse</a></code>
- <code><a href="./src/resources/fiat.ts">OnrampAsset</a></code>
- <code><a href="./src/resources/fiat.ts">OnrampChain</a></code>
- <code><a href="./src/resources/fiat.ts">OnrampDepositInstructions</a></code>
- <code><a href="./src/resources/fiat.ts">OnrampKYCResponse</a></code>
- <code><a href="./src/resources/fiat.ts">OnrampKYCStatus</a></code>
- <code><a href="./src/resources/fiat.ts">OnrampResponse</a></code>
- <code><a href="./src/resources/fiat.ts">OnrampTransferStatus</a></code>
- <code><a href="./src/resources/fiat.ts">OrganizationExternalFiatAccount</a></code>
- <code><a href="./src/resources/fiat.ts">OrganizationExternalFiatAccountResponse</a></code>
- <code><a href="./src/resources/fiat.ts">PayoutDestination</a></code>
- <code><a href="./src/resources/fiat.ts">PayoutPaymentRail</a></code>
- <code><a href="./src/resources/fiat.ts">PayoutSource</a></code>
- <code><a href="./src/resources/fiat.ts">PayoutTravelRule</a></code>
- <code><a href="./src/resources/fiat.ts">TravelRuleBusinessCounterparty</a></code>
- <code><a href="./src/resources/fiat.ts">TravelRuleCounterparty</a></code>
- <code><a href="./src/resources/fiat.ts">TravelRuleIndividualCounterparty</a></code>
- <code><a href="./src/resources/fiat.ts">TravelRuleSelfCounterparty</a></code>
- <code><a href="./src/resources/fiat.ts">VerificationAddress</a></code>
- <code><a href="./src/resources/fiat.ts">VerificationDocument</a></code>

# Onramps

Types:

- <code><a href="./src/resources/onramps.ts">BridgeFiatCustomerResponse</a></code>
- <code><a href="./src/resources/onramps.ts">BridgeFiatRejectionReason</a></code>
- <code><a href="./src/resources/onramps.ts">BridgeSandboxFiatCustomerResponse</a></code>
- <code><a href="./src/resources/onramps.ts">Caip2ChainID</a></code>
- <code><a href="./src/resources/onramps.ts">CreateLinkAuthIntentInput</a></code>
- <code><a href="./src/resources/onramps.ts">CreateLinkAuthIntentResponse</a></code>
- <code><a href="./src/resources/onramps.ts">CreateOrUpdateFiatCustomerRequestInput</a></code>
- <code><a href="./src/resources/onramps.ts">CreateStripeOnrampSessionInput</a></code>
- <code><a href="./src/resources/onramps.ts">CreateStripeOnrampSessionResponse</a></code>
- <code><a href="./src/resources/onramps.ts">ExchangeStripeTokensInput</a></code>
- <code><a href="./src/resources/onramps.ts">ExchangeStripeTokensResponse</a></code>
- <code><a href="./src/resources/onramps.ts">FiatAmount</a></code>
- <code><a href="./src/resources/onramps.ts">FiatCurrencyCode</a></code>
- <code><a href="./src/resources/onramps.ts">FiatCustomerResponse</a></code>
- <code><a href="./src/resources/onramps.ts">FiatOnrampDestination</a></code>
- <code><a href="./src/resources/onramps.ts">FiatOnrampEnvironment</a></code>
- <code><a href="./src/resources/onramps.ts">FiatOnrampProvider</a></code>
- <code><a href="./src/resources/onramps.ts">FiatOnrampProviderError</a></code>
- <code><a href="./src/resources/onramps.ts">FiatOnrampQuote</a></code>
- <code><a href="./src/resources/onramps.ts">FiatOnrampSource</a></code>
- <code><a href="./src/resources/onramps.ts">FiatOnrampStripeSDKSessionResponse</a></code>
- <code><a href="./src/resources/onramps.ts">FiatOnrampTransactionStatus</a></code>
- <code><a href="./src/resources/onramps.ts">FiatOnrampURLSessionResponse</a></code>
- <code><a href="./src/resources/onramps.ts">GetFiatCustomerRequestInput</a></code>
- <code><a href="./src/resources/onramps.ts">GetFiatOnrampQuotesInput</a></code>
- <code><a href="./src/resources/onramps.ts">GetFiatOnrampQuotesResponse</a></code>
- <code><a href="./src/resources/onramps.ts">GetFiatOnrampTransactionStatusInput</a></code>
- <code><a href="./src/resources/onramps.ts">GetFiatOnrampTransactionStatusResponse</a></code>
- <code><a href="./src/resources/onramps.ts">GetFiatOnrampURLInput</a></code>
- <code><a href="./src/resources/onramps.ts">GetFiatOnrampURLResponse</a></code>
- <code><a href="./src/resources/onramps.ts">GetStripeCryptoCustomerResponse</a></code>
- <code><a href="./src/resources/onramps.ts">GetStripeOnrampTransactionLimitsQueryParams</a></code>
- <code><a href="./src/resources/onramps.ts">GetStripeOnrampTransactionLimitsResponse</a></code>
- <code><a href="./src/resources/onramps.ts">LinkAuthIntentCreated</a></code>
- <code><a href="./src/resources/onramps.ts">LinkAuthIntentNoAccount</a></code>
- <code><a href="./src/resources/onramps.ts">ListStripeConsumerWalletsResponse</a></code>
- <code><a href="./src/resources/onramps.ts">ListStripePaymentTokensResponse</a></code>
- <code><a href="./src/resources/onramps.ts">OnrampSessionParams</a></code>
- <code><a href="./src/resources/onramps.ts">OnrampSessionTransactionDetails</a></code>
- <code><a href="./src/resources/onramps.ts">RefreshStripeQuoteResponse</a></code>
- <code><a href="./src/resources/onramps.ts">StripeConsumerWallet</a></code>
- <code><a href="./src/resources/onramps.ts">StripeCryptoCustomerActive</a></code>
- <code><a href="./src/resources/onramps.ts">StripeCryptoCustomerExpired</a></code>
- <code><a href="./src/resources/onramps.ts">StripeCryptoCustomerNone</a></code>
- <code><a href="./src/resources/onramps.ts">StripeKYCRegion</a></code>
- <code><a href="./src/resources/onramps.ts">StripeKYCTier</a></code>
- <code><a href="./src/resources/onramps.ts">StripeOnrampCheckoutResponse</a></code>
- <code><a href="./src/resources/onramps.ts">StripeOnrampSessionStatus</a></code>
- <code><a href="./src/resources/onramps.ts">StripeOnrampTransactionLimit</a></code>
- <code><a href="./src/resources/onramps.ts">StripePaymentToken</a></code>
- <code><a href="./src/resources/onramps.ts">StripeTransactionDetails</a></code>
- <code><a href="./src/resources/onramps.ts">StripeVerification</a></code>

# Funding

Types:

- <code><a href="./src/resources/funding.ts">CoinbaseBlockchain</a></code>
- <code><a href="./src/resources/funding.ts">CoinbaseEthereumAsset</a></code>
- <code><a href="./src/resources/funding.ts">CoinbaseOnRampEthereumAddress</a></code>
- <code><a href="./src/resources/funding.ts">CoinbaseOnRampInitEthereumInput</a></code>
- <code><a href="./src/resources/funding.ts">CoinbaseOnRampInitInput</a></code>
- <code><a href="./src/resources/funding.ts">CoinbaseOnRampInitResponse</a></code>
- <code><a href="./src/resources/funding.ts">CoinbaseOnRampInitSolanaInput</a></code>
- <code><a href="./src/resources/funding.ts">CoinbaseOnRampSolanaAddress</a></code>
- <code><a href="./src/resources/funding.ts">CoinbaseOnRampStatus</a></code>
- <code><a href="./src/resources/funding.ts">CoinbaseOnRampStatusResponse</a></code>
- <code><a href="./src/resources/funding.ts">CoinbaseSolanaAsset</a></code>
- <code><a href="./src/resources/funding.ts">MoonpayCurrencyCode</a></code>
- <code><a href="./src/resources/funding.ts">MoonpayFiatOnRampEthereumConfig</a></code>
- <code><a href="./src/resources/funding.ts">MoonpayFiatOnRampEthereumInput</a></code>
- <code><a href="./src/resources/funding.ts">MoonpayFiatOnRampSolanaConfig</a></code>
- <code><a href="./src/resources/funding.ts">MoonpayFiatOnRampSolanaInput</a></code>
- <code><a href="./src/resources/funding.ts">MoonpayOnRampSandboxConfig</a></code>
- <code><a href="./src/resources/funding.ts">MoonpayOnRampSignInput</a></code>
- <code><a href="./src/resources/funding.ts">MoonpayOnRampSignResponse</a></code>
- <code><a href="./src/resources/funding.ts">MoonpayPaymentMethod</a></code>
- <code><a href="./src/resources/funding.ts">MoonpaySolanaCurrencyCode</a></code>
- <code><a href="./src/resources/funding.ts">MoonpayUiConfig</a></code>
- <code><a href="./src/resources/funding.ts">MoonpayUiTheme</a></code>

# CrossApp

Types:

- <code><a href="./src/resources/cross-app.ts">CrossAppConnection</a></code>
- <code><a href="./src/resources/cross-app.ts">CrossAppConnectionsResponse</a></code>

# OAuth

Types:

- <code><a href="./src/resources/oauth.ts">DeviceAuthorizationResponse</a></code>
- <code><a href="./src/resources/oauth.ts">OAuthGrant</a></code>
- <code><a href="./src/resources/oauth.ts">OAuthGrantListResponse</a></code>
- <code><a href="./src/resources/oauth.ts">OAuthGrantRevokeResponse</a></code>

# Yield

Types:

- <code><a href="./src/resources/yield.ts">EthereumVaultDetailsInput</a></code>
- <code><a href="./src/resources/yield.ts">EthereumVaultDetailsResponse</a></code>
- <code><a href="./src/resources/yield.ts">EthereumVaultPosition</a></code>
- <code><a href="./src/resources/yield.ts">EthereumVaultResponse</a></code>
- <code><a href="./src/resources/yield.ts">EthereumYieldClaimIDInput</a></code>
- <code><a href="./src/resources/yield.ts">EthereumYieldClaimInput</a></code>
- <code><a href="./src/resources/yield.ts">EthereumYieldClaimResponse</a></code>
- <code><a href="./src/resources/yield.ts">EthereumYieldClaimReward</a></code>
- <code><a href="./src/resources/yield.ts">EthereumYieldDepositInput</a></code>
- <code><a href="./src/resources/yield.ts">EthereumYieldPositionResponse</a></code>
- <code><a href="./src/resources/yield.ts">EthereumYieldPositionsInput</a></code>
- <code><a href="./src/resources/yield.ts">EthereumYieldProvider</a></code>
- <code><a href="./src/resources/yield.ts">EthereumYieldSweepIDInput</a></code>
- <code><a href="./src/resources/yield.ts">EthereumYieldSweepResponse</a></code>
- <code><a href="./src/resources/yield.ts">EthereumYieldSweepStatus</a></code>
- <code><a href="./src/resources/yield.ts">EthereumYieldSweepType</a></code>
- <code><a href="./src/resources/yield.ts">EthereumYieldWithdrawInput</a></code>
- <code><a href="./src/resources/yield.ts">EvmCaip2ChainID</a></code>
- <code><a href="./src/resources/yield.ts">VaultAsset</a></code>

# KrakenEmbed

Types:

- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedAssetSortOption</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedCancelCustomOrderInput</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedCancelCustomOrderPath</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedCancelCustomOrderResponse</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedCancelCustomOrderResult</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedCountryCode</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedCreateCustomOrderInput</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedCreateCustomOrderResponse</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedCreateCustomOrderResult</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedCurrentDayPnl</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedCustomOrder</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedCustomOrderAction</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedCustomOrderAmount</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedCustomOrderOccurrence</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedCustomOrderOccurrenceExecutedAction</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedCustomOrderOccurrenceStatus</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedCustomOrderOccurrenceTrigger</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedCustomOrderOccurrenceTriggerType</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedCustomOrderQuoteAsset</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedCustomOrderStatus</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedCustomOrderStatusValue</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedCustomOrderTrigger</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedCustomOrderTriggerCondition</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedEarnAmount</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedEarnAprEstimate</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedEarnAsset</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedEarnUserAllocation</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedFullName</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedGetAssetListQueryParamsSchema</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedGetCustomOrderHistoryQueryParams</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedGetCustomOrderHistoryResponse</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedGetCustomOrderHistoryResult</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedGetCustomOrderQueryParams</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedGetCustomOrderResponse</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedGetCustomOrderResult</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedGetEarnAssetsKrakenResponse</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedGetEarnAssetsQueryParams</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedGetEarnAssetsResponse</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedGetEarnAssetsResult</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedGetEarnSummaryKrakenResponse</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedGetEarnSummaryQueryParams</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedGetEarnSummaryResponse</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedGetEarnSummaryResult</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedGetPortfolioDetailsQueryParamsSchema</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedGetPortfolioSummaryQueryParams</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedGetPortfolioSummaryResponse</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedGetPortfolioSummaryResult</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedGetPortfolioTransactionsQueryParamsSchema</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedGetQuoteQueryParams</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedIdentityDocumentType</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedIncludeCurrentDayPnlQueryParam</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedListCustomOrdersQueryParams</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedListCustomOrdersResponse</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedListCustomOrdersResult</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedPortfolioSummaryPayload</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedPortfolioTransactionRefID</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedPortfolioTransactionRefIDType</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedQuoteType</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedResidence</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedResidenceDocumentType</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedSortingOrder</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedStartAddressMetadata</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedStartAddressVerificationURLInput</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedStartIdentityInfo</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedStartIdentityMetadata</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedStartIdentityVerificationURLInput</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedStartLivenessVerificationURLInput</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedStartVerificationDebug</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedStartVerificationURLInput</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedStartVerificationURLResponse</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedStartVerificationURLResult</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedToggleAutoEarnKrakenResponse</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedToggleAutoEarnQueryParams</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedToggleAutoEarnResponse</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedTransactionStatus</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedTransactionType</a></code>
- <code><a href="./src/resources/kraken-embed.ts">KrakenEmbedUpcomingReward</a></code>

# Actions

Types:

- <code><a href="./src/resources/actions.ts">ListActions</a></code>

# Swaps

Types:

- <code><a href="./src/resources/swaps.ts">SwapDestination</a></code>
- <code><a href="./src/resources/swaps.ts">SwapQuoteDestination</a></code>
- <code><a href="./src/resources/swaps.ts">SwapQuoteRequestBody</a></code>
- <code><a href="./src/resources/swaps.ts">SwapQuoteResponse</a></code>
- <code><a href="./src/resources/swaps.ts">SwapRequestBody</a></code>
- <code><a href="./src/resources/swaps.ts">SwapSource</a></code>
