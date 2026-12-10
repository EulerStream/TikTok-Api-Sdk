import { AccountsApi,
  AnalyticsApi,
  AuthenticationApi,
  TikTokCaptchasApi,
  TikTokLIVEApi,
  TikTokLIVEAgenciesApi,
  TikTokLIVEAlertTargetsApi,
  TikTokLIVEAlertsApi,
  TikTokLIVEAnchorsApi,
  TikTokLIVEEventsApi,
  TikTokLIVEGiftsApi,
  TikTokLIVEModerationApi,
  TikTokLIVERankingsApi,
  TikTokLIVERoomsApi,
  TikTokLinksApi,
  TikTokOAuthApi,
  TikTokSearchApi,
  TikTokSigningApi,
  TikTokSoundsApi,
  TikTokTagsApi,
  TikTokUsersApi,
  TikTokVideosApi,
  TikTokWebSocketAPIApi } from "@/sdk";
import {buildConfig, ClientConfiguration} from "@/utils";

// Exports
export * from './sdk';
export * from './utils';

// Export an API Client
export class TikTokApiSdk {

  public readonly accounts: AccountsApi;
  public readonly analytics: AnalyticsApi;
  public readonly authentication: AuthenticationApi;
  public readonly captchas: TikTokCaptchasApi;
  public readonly webcast: TikTokLIVEApi;
  public readonly agencies: TikTokLIVEAgenciesApi;
  public readonly alertTargets: TikTokLIVEAlertTargetsApi;
  public readonly alerts: TikTokLIVEAlertsApi;
  public readonly anchors: TikTokLIVEAnchorsApi;
  public readonly tikTokLiveEvents: TikTokLIVEEventsApi;
  public readonly gifts: TikTokLIVEGiftsApi;
  public readonly moderation: TikTokLIVEModerationApi;
  public readonly rankings: TikTokLIVERankingsApi;
  public readonly rooms: TikTokLIVERoomsApi;
  public readonly tikTokLinks: TikTokLinksApi;
  public readonly tikTokOAuth: TikTokOAuthApi;
  public readonly tikTokSearch: TikTokSearchApi;
  public readonly signing: TikTokSigningApi;
  public readonly tikTokSounds: TikTokSoundsApi;
  public readonly tikTokTags: TikTokTagsApi;
  public readonly tikTokUsers: TikTokUsersApi;
  public readonly tikTokVideos: TikTokVideosApi;
  public readonly tikTokWebSocketAPI: TikTokWebSocketAPIApi;
  public readonly configuration: ClientConfiguration;

  /**
   * EulerStream API Client
   *
   * @param config The configuration for the API client
   */
  constructor(
      config: Partial<ClientConfiguration> = {}
  ) {

    // Build the config
    this.configuration = buildConfig(config);

    // Set up the APIs
    this.accounts = new AccountsApi(this.configuration);
    this.analytics = new AnalyticsApi(this.configuration);
    this.authentication = new AuthenticationApi(this.configuration);
    this.captchas = new TikTokCaptchasApi(this.configuration);
    this.webcast = new TikTokLIVEApi(this.configuration);
    this.agencies = new TikTokLIVEAgenciesApi(this.configuration);
    this.alertTargets = new TikTokLIVEAlertTargetsApi(this.configuration);
    this.alerts = new TikTokLIVEAlertsApi(this.configuration);
    this.anchors = new TikTokLIVEAnchorsApi(this.configuration);
    this.tikTokLiveEvents = new TikTokLIVEEventsApi(this.configuration);
    this.gifts = new TikTokLIVEGiftsApi(this.configuration);
    this.moderation = new TikTokLIVEModerationApi(this.configuration);
    this.rankings = new TikTokLIVERankingsApi(this.configuration);
    this.rooms = new TikTokLIVERoomsApi(this.configuration);
    this.tikTokLinks = new TikTokLinksApi(this.configuration);
    this.tikTokOAuth = new TikTokOAuthApi(this.configuration);
    this.tikTokSearch = new TikTokSearchApi(this.configuration);
    this.signing = new TikTokSigningApi(this.configuration);
    this.tikTokSounds = new TikTokSoundsApi(this.configuration);
    this.tikTokTags = new TikTokTagsApi(this.configuration);
    this.tikTokUsers = new TikTokUsersApi(this.configuration);
    this.tikTokVideos = new TikTokVideosApi(this.configuration);
    this.tikTokWebSocketAPI = new TikTokWebSocketAPIApi(this.configuration);

  }

}

export default TikTokApiSdk;

/** @deprecated Use {@link TikTokApiSdk} instead. This name will be removed in a future major version. */
export const EulerStreamApiClient = TikTokApiSdk;
/** @deprecated Use {@link TikTokApiSdk} instead. This name will be removed in a future major version. */
export type EulerStreamApiClient = TikTokApiSdk;
