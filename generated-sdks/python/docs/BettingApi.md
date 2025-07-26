# arbiboard_sdk.BettingApi
Official Python SDK for ArbiBoard API

All URIs are relative to *https://api.arbiboard.app*

Method | HTTP request | Description
------------- | ------------- | -------------
[**place_bet**](BettingApi.md#place_bet) | **POST** /place_bet | Piazza una scommessa


# **place_bet**
> PlaceBet200Response place_bet(bet_placement)

Piazza una scommessa

Piazza una scommessa su un bookmaker specifico con supporto per background sync offline

### Example

* Api Key Authentication (ApiKeyAuth):

```python
import arbiboard_sdk
from arbiboard_sdk.models.bet_placement import BetPlacement
from arbiboard_sdk.models.place_bet200_response import PlaceBet200Response
from arbiboard_sdk.rest import ApiException
from pprint import pprint

# Defining the host is optional and defaults to https://api.arbiboard.app
# See configuration.py for a list of all supported configuration parameters.
configuration = arbiboard_sdk.Configuration(
    host = "https://api.arbiboard.app"
)

# The client must configure the authentication and authorization parameters
# in accordance with the API server security policy.
# Examples for each auth method are provided below, use the example that
# satisfies your auth use case.

# Configure API key authorization: ApiKeyAuth
configuration.api_key['ApiKeyAuth'] = os.environ["API_KEY"]

# Uncomment below to setup prefix (e.g. Bearer) for API key, if needed
# configuration.api_key_prefix['ApiKeyAuth'] = 'Bearer'

# Enter a context with an instance of the API client
with arbiboard_sdk.ApiClient(configuration) as api_client:
    # Create an instance of the API class
    api_instance = arbiboard_sdk.BettingApi(api_client)
    bet_placement = arbiboard_sdk.BetPlacement() # BetPlacement | 

    try:
        # Piazza una scommessa
        api_response = api_instance.place_bet(bet_placement)
        print("The response of BettingApi->place_bet:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling BettingApi->place_bet: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **bet_placement** | [**BetPlacement**](BetPlacement.md)|  | 

### Return type

[**PlaceBet200Response**](PlaceBet200Response.md)

### Authorization

[ApiKeyAuth](../README.md#ApiKeyAuth)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Scommessa piazzata con successo |  -  |
**202** | Scommessa accodata per background sync (offline) |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

