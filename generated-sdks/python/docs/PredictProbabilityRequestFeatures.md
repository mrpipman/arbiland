# PredictProbabilityRequestFeatures


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**home_recent_form** | **float** | Forma recente squadra casa | 
**away_recent_form** | **float** | Forma recente squadra trasferta | 
**head_to_head** | **float** | Storico scontri diretti | [optional] 
**market_liquidity** | **float** | Liquidità del mercato | [optional] 
**odds_movement** | **float** | Movimento delle quote | [optional] 

## Example

```python
from arbiboard_sdk.models.predict_probability_request_features import PredictProbabilityRequestFeatures

# TODO update the JSON string below
json = "{}"
# create an instance of PredictProbabilityRequestFeatures from a JSON string
predict_probability_request_features_instance = PredictProbabilityRequestFeatures.from_json(json)
# print the JSON string representation of the object
print(PredictProbabilityRequestFeatures.to_json())

# convert the object into a dict
predict_probability_request_features_dict = predict_probability_request_features_instance.to_dict()
# create an instance of PredictProbabilityRequestFeatures from a dict
predict_probability_request_features_from_dict = PredictProbabilityRequestFeatures.from_dict(predict_probability_request_features_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


